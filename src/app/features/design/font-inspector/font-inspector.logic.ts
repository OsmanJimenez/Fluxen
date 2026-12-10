export type FontBinaryFormat = 'TrueType (TTF)' | 'OpenType CFF (OTF)' | 'WOFF' | 'WOFF2' | 'Desconocido';

export interface FontMetadata {
  readonly fileName: string;
  readonly byteSize: number;
  readonly format: FontBinaryFormat;
  readonly numTables: number | null;
  readonly familyName: string | null;
  readonly subfamilyName: string | null;
  readonly version: string | null;
  readonly postScriptName: string | null;
}

export const WATERFALL_SIZES: readonly number[] = [12, 16, 20, 28, 36, 48, 64];

export const GLYPH_GROUPS: ReadonlyArray<{ label: string; glyphs: string[] }> = [
  { label: 'Mayúsculas', glyphs: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('') },
  { label: 'Minúsculas', glyphs: 'abcdefghijklmnopqrstuvwxyz'.split('') },
  { label: 'Números y símbolos', glyphs: '0123456789!@#$%^&*()-_=+[]{}|;:\'",.<>?/'.split('') },
];

function readTag(view: DataView, offset: number): string {
  return String.fromCharCode(
    view.getUint8(offset),
    view.getUint8(offset + 1),
    view.getUint8(offset + 2),
    view.getUint8(offset + 3),
  );
}

function decodeNameBytes(bytes: Uint8Array, platformId: number): string {
  if (platformId === 3 || platformId === 0) {
    let out = '';
    for (let i = 0; i + 1 < bytes.length; i += 2) {
      out += String.fromCharCode((bytes[i] << 8) | bytes[i + 1]);
    }
    return out;
  }
  return Array.from(bytes, (b) => String.fromCharCode(b)).join('');
}

function parseSfntNameTable(buffer: ArrayBuffer, numTables: number): Record<number, string> {
  const view = new DataView(buffer);
  let nameOffset = 0;
  let nameLength = 0;

  for (let i = 0; i < numTables; i++) {
    const entryOffset = 12 + i * 16;
    if (entryOffset + 16 > buffer.byteLength) break;
    const tag = readTag(view, entryOffset);
    if (tag === 'name') {
      nameOffset = view.getUint32(entryOffset + 8);
      nameLength = view.getUint32(entryOffset + 12);
      break;
    }
  }

  if (!nameOffset || nameOffset + 6 > buffer.byteLength || nameOffset + nameLength > buffer.byteLength) {
    return {};
  }

  const count = view.getUint16(nameOffset + 2);
  const stringOffset = nameOffset + view.getUint16(nameOffset + 4);
  const names: Record<number, string> = {};

  for (let i = 0; i < count; i++) {
    const recOffset = nameOffset + 6 + i * 12;
    if (recOffset + 12 > buffer.byteLength) break;
    const platformId = view.getUint16(recOffset);
    const nameId = view.getUint16(recOffset + 6);
    const length = view.getUint16(recOffset + 8);
    const offset = view.getUint16(recOffset + 10);

    if (![1, 2, 5, 6].includes(nameId)) continue;
    const start = stringOffset + offset;
    if (start + length > buffer.byteLength) continue;

    const decoded = decodeNameBytes(new Uint8Array(buffer, start, length), platformId).trim();
    if (decoded && (!names[nameId] || platformId === 3)) {
      names[nameId] = decoded;
    }
  }

  return names;
}

export function inspectFontBinary(buffer: ArrayBuffer, fileName: string): FontMetadata {
  if (buffer.byteLength < 12) {
    throw new Error('El archivo es demasiado pequeño para ser una fuente válida.');
  }
  const view = new DataView(buffer);
  const sig = view.getUint32(0);
  const tag = readTag(view, 0);

  let format: FontBinaryFormat = 'Desconocido';
  let numTables: number | null = null;
  let names: Record<number, string> = {};

  if (tag === 'wOF2') {
    format = 'WOFF2';
    numTables = view.getUint16(12);
  } else if (tag === 'wOFF') {
    format = 'WOFF';
    numTables = view.getUint16(12);
  } else if (tag === 'OTTO') {
    format = 'OpenType CFF (OTF)';
    numTables = view.getUint16(4);
    names = parseSfntNameTable(buffer, numTables);
  } else if (sig === 0x00010000 || tag === 'true') {
    format = 'TrueType (TTF)';
    numTables = view.getUint16(4);
    names = parseSfntNameTable(buffer, numTables);
  }

  return {
    fileName,
    byteSize: buffer.byteLength,
    format,
    numTables,
    familyName: names[1] ?? null,
    subfamilyName: names[2] ?? null,
    version: names[5] ?? null,
    postScriptName: names[6] ?? null,
  };
}
