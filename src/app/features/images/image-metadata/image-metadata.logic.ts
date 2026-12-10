export interface MetadataEntry {
  readonly group: 'Archivo' | 'EXIF' | 'PNG Text';
  readonly key: string;
  readonly value: string;
}

export interface ImageMetadataReport {
  readonly fileName: string;
  readonly detectedFormat: string;
  readonly byteSize: number;
  readonly hasExif: boolean;
  readonly hasGpsTag: boolean;
  readonly entries: readonly MetadataEntry[];
}

const IFD0_TAG_NAMES: Record<number, string> = {
  0x010e: 'ImageDescription',
  0x010f: 'Make (Fabricante)',
  0x0110: 'Model (Modelo)',
  0x0112: 'Orientation',
  0x0131: 'Software',
  0x0132: 'DateTime',
  0x013b: 'Artist',
  0x8298: 'Copyright',
  0x8825: 'GPSInfoIFDPointer',
};

export function detectImageSignature(bytes: Uint8Array): string {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'JPEG';
  }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return 'PNG';
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'WebP';
  }
  if (bytes.length >= 6 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) {
    return 'GIF';
  }
  if (bytes.length >= 2 && bytes[0] === 0x42 && bytes[1] === 0x4d) {
    return 'BMP';
  }
  return 'Desconocido';
}

function readAscii(bytes: Uint8Array, start: number, len: number): string {
  const end = Math.min(bytes.length, start + len);
  let out = '';
  for (let i = start; i < end; i++) {
    if (bytes[i] === 0) break;
    out += String.fromCharCode(bytes[i]);
  }
  return out.trim();
}

function parseJpegExif(bytes: Uint8Array): { entries: MetadataEntry[]; hasExif: boolean; hasGpsTag: boolean } {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 2;
  const entries: MetadataEntry[] = [];
  let hasExif = false;
  let hasGpsTag = false;

  while (offset + 4 < bytes.length) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    if (marker === 0xda || marker === 0xd9) break;
    const segLen = view.getUint16(offset + 2, false);
    if (segLen < 2 || offset + 2 + segLen > bytes.length) break;

    if (marker === 0xe1 && readAscii(bytes, offset + 4, 6) === 'Exif') {
      hasExif = true;
      const tiffStart = offset + 10;
      if (tiffStart + 8 < bytes.length) {
        const littleEndian = bytes[tiffStart] === 0x49 && bytes[tiffStart + 1] === 0x49;
        const ifdOffset = view.getUint32(tiffStart + 4, littleEndian);
        const ifdStart = tiffStart + ifdOffset;
        if (ifdStart + 2 <= bytes.length) {
          const count = view.getUint16(ifdStart, littleEndian);
          for (let i = 0; i < count; i++) {
            const entryPos = ifdStart + 2 + i * 12;
            if (entryPos + 12 > bytes.length) break;
            const tag = view.getUint16(entryPos, littleEndian);
            const type = view.getUint16(entryPos + 2, littleEndian);
            const numValues = view.getUint32(entryPos + 4, littleEndian);

            if (tag === 0x8825) {
              hasGpsTag = true;
              entries.push({ group: 'EXIF', key: 'GPS', value: 'Bloque GPS detectado en EXIF' });
              continue;
            }
            const tagName = IFD0_TAG_NAMES[tag];
            if (!tagName) continue;

            if (type === 2) {
              // ASCII
              const valOffset =
                numValues <= 4
                  ? entryPos + 8
                  : tiffStart + view.getUint32(entryPos + 8, littleEndian);
              const text = readAscii(bytes, valOffset, numValues);
              if (text) entries.push({ group: 'EXIF', key: tagName, value: text });
            } else if (type === 3 && numValues >= 1) {
              // SHORT
              const val = view.getUint16(entryPos + 8, littleEndian);
              entries.push({ group: 'EXIF', key: tagName, value: String(val) });
            }
          }
        }
      }
      break;
    }
    offset += 2 + segLen;
  }

  return { entries, hasExif, hasGpsTag };
}

function parsePngTextChunks(bytes: Uint8Array): MetadataEntry[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const entries: MetadataEntry[] = [];
  let offset = 8;
  while (offset + 12 <= bytes.length) {
    const length = view.getUint32(offset, false);
    const chunkType = readAscii(bytes, offset + 4, 4);
    const dataStart = offset + 8;
    if (dataStart + length > bytes.length) break;

    if (chunkType === 'tEXt' && length > 0 && length < 4096) {
      let sep = -1;
      for (let i = dataStart; i < dataStart + length; i++) {
        if (bytes[i] === 0) {
          sep = i;
          break;
        }
      }
      if (sep > dataStart) {
        const key = readAscii(bytes, dataStart, sep - dataStart);
        const val = readAscii(bytes, sep + 1, dataStart + length - (sep + 1));
        if (key && val) entries.push({ group: 'PNG Text', key, value: val });
      }
    }
    offset += 12 + length;
  }
  return entries;
}

export function inspectImageMetadataBytes(
  buffer: ArrayBuffer,
  fileName: string,
): ImageMetadataReport {
  const bytes = new Uint8Array(buffer);
  const detectedFormat = detectImageSignature(bytes);
  const entries: MetadataEntry[] = [
    { group: 'Archivo', key: 'Nombre', value: fileName },
    { group: 'Archivo', key: 'Formato binario', value: detectedFormat },
    { group: 'Archivo', key: 'Tamaño', value: `${bytes.byteLength} bytes` },
  ];

  let hasExif = false;
  let hasGpsTag = false;

  if (detectedFormat === 'JPEG') {
    const exif = parseJpegExif(bytes);
    hasExif = exif.hasExif;
    hasGpsTag = exif.hasGpsTag;
    entries.push(...exif.entries);
  } else if (detectedFormat === 'PNG') {
    entries.push(...parsePngTextChunks(bytes));
  }

  return {
    fileName,
    detectedFormat,
    byteSize: bytes.byteLength,
    hasExif,
    hasGpsTag,
    entries,
  };
}
