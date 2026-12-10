export interface BinaryExifEntry {
  readonly group: 'Archivo' | 'Cámara / EXIF' | 'Privacidad / GPS' | 'PNG Text';
  readonly key: string;
  readonly value: string;
  readonly sensitive: boolean;
}

export interface BinaryExifReport {
  readonly fileName: string;
  readonly detectedFormat: string;
  readonly byteSize: number;
  readonly hasExif: boolean;
  readonly hasGps: boolean;
  readonly sensitiveCount: number;
  readonly entries: readonly BinaryExifEntry[];
}

const IFD0_TAGS: Record<number, { label: string; sensitive: boolean }> = {
  0x010e: { label: 'Descripción', sensitive: false },
  0x010f: { label: 'Fabricante (Make)', sensitive: true },
  0x0110: { label: 'Modelo de cámara (Model)', sensitive: true },
  0x0112: { label: 'Orientación', sensitive: false },
  0x0131: { label: 'Software', sensitive: true },
  0x0132: { label: 'Fecha y hora (DateTime)', sensitive: true },
  0x013b: { label: 'Autor (Artist)', sensitive: true },
  0x8298: { label: 'Copyright', sensitive: false },
};

export function detectBinaryImageFormat(bytes: Uint8Array): string {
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
  return 'Desconocido';
}

function readAsciiZ(bytes: Uint8Array, start: number, maxLen: number): string {
  const end = Math.min(bytes.length, start + maxLen);
  let out = '';
  for (let i = start; i < end; i++) {
    if (bytes[i] === 0) break;
    out += String.fromCharCode(bytes[i]);
  }
  return out.trim();
}

function extractJpegExifEntries(bytes: Uint8Array): {
  entries: BinaryExifEntry[];
  hasExif: boolean;
  hasGps: boolean;
} {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 2;
  const entries: BinaryExifEntry[] = [];
  let hasExif = false;
  let hasGps = false;

  while (offset + 4 < bytes.length) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    if (marker === 0xda || marker === 0xd9) break;
    const segLen = view.getUint16(offset + 2, false);
    if (segLen < 2 || offset + 2 + segLen > bytes.length) break;

    if (marker === 0xe1 && readAsciiZ(bytes, offset + 4, 6) === 'Exif') {
      hasExif = true;
      const tiffStart = offset + 10;
      if (tiffStart + 8 < bytes.length) {
        const littleEndian = bytes[tiffStart] === 0x49 && bytes[tiffStart + 1] === 0x49;
        const ifdOffset = view.getUint32(tiffStart + 4, littleEndian);
        const ifdStart = tiffStart + ifdOffset;
        if (ifdStart + 2 <= bytes.length) {
          const count = view.getUint16(ifdStart, littleEndian);
          for (let i = 0; i < count; i++) {
            const pos = ifdStart + 2 + i * 12;
            if (pos + 12 > bytes.length) break;
            const tag = view.getUint16(pos, littleEndian);
            const type = view.getUint16(pos + 2, littleEndian);
            const numValues = view.getUint32(pos + 4, littleEndian);

            if (tag === 0x8825) {
              hasGps = true;
              entries.push({
                group: 'Privacidad / GPS',
                key: 'GPSInfoIFD',
                value: 'Coordenadas o puntero GPS presente en el encabezado EXIF',
                sensitive: true,
              });
              continue;
            }

            const meta = IFD0_TAGS[tag];
            if (!meta) continue;

            if (type === 2) {
              const valOffset =
                numValues <= 4 ? pos + 8 : tiffStart + view.getUint32(pos + 8, littleEndian);
              const text = readAsciiZ(bytes, valOffset, numValues);
              if (text) {
                entries.push({
                  group: 'Cámara / EXIF',
                  key: meta.label,
                  value: text,
                  sensitive: meta.sensitive,
                });
              }
            } else if (type === 3 && numValues >= 1) {
              const val = view.getUint16(pos + 8, littleEndian);
              entries.push({
                group: 'Cámara / EXIF',
                key: meta.label,
                value: String(val),
                sensitive: meta.sensitive,
              });
            }
          }
        }
      }
      break;
    }
    offset += 2 + segLen;
  }

  return { entries, hasExif, hasGps };
}

function extractPngTextEntries(bytes: Uint8Array): BinaryExifEntry[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const entries: BinaryExifEntry[] = [];
  let offset = 8;

  while (offset + 12 <= bytes.length) {
    const length = view.getUint32(offset, false);
    const chunkType = readAsciiZ(bytes, offset + 4, 4);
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
        const key = readAsciiZ(bytes, dataStart, sep - dataStart);
        const val = readAsciiZ(bytes, sep + 1, dataStart + length - (sep + 1));
        if (key && val) {
          entries.push({
            group: 'PNG Text',
            key,
            value: val,
            sensitive: /author|software|comment|camera|gps/i.test(key),
          });
        }
      }
    }
    offset += 12 + length;
  }

  return entries;
}

export function parseBinaryExifReport(
  buffer: ArrayBuffer,
  fileName: string,
): BinaryExifReport {
  const bytes = new Uint8Array(buffer);
  const detectedFormat = detectBinaryImageFormat(bytes);
  const entries: BinaryExifEntry[] = [
    { group: 'Archivo', key: 'Nombre', value: fileName, sensitive: false },
    { group: 'Archivo', key: 'Formato binario', value: detectedFormat, sensitive: false },
    { group: 'Archivo', key: 'Tamaño', value: `${bytes.byteLength} bytes`, sensitive: false },
  ];

  let hasExif = false;
  let hasGps = false;

  if (detectedFormat === 'JPEG') {
    const exif = extractJpegExifEntries(bytes);
    hasExif = exif.hasExif;
    hasGps = exif.hasGps;
    entries.push(...exif.entries);
  } else if (detectedFormat === 'PNG') {
    entries.push(...extractPngTextEntries(bytes));
  }

  const sensitiveCount = entries.filter((e) => e.sensitive).length;
  return {
    fileName,
    detectedFormat,
    byteSize: bytes.byteLength,
    hasExif,
    hasGps,
    sensitiveCount,
    entries,
  };
}
