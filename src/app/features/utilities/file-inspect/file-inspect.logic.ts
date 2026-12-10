const MAGIC_SIGS: ReadonlyArray<{ mime: string; label: string; bytes: number[] }> = [
  { mime: 'image/png', label: 'PNG Image', bytes: [0x89, 0x50, 0x4e, 0x47] },
  { mime: 'image/jpeg', label: 'JPEG Image', bytes: [0xff, 0xd8, 0xff] },
  { mime: 'image/gif', label: 'GIF Image', bytes: [0x47, 0x49, 0x46, 0x38] },
  { mime: 'application/pdf', label: 'PDF Document', bytes: [0x25, 0x50, 0x44, 0x46] },
  { mime: 'application/zip', label: 'ZIP / OOXML Archive', bytes: [0x50, 0x4b, 0x03, 0x04] },
  { mime: 'application/gzip', label: 'GZIP Archive', bytes: [0x1f, 0x8b] },
  { mime: 'audio/wav', label: 'RIFF (WAV / WebP / AVI)', bytes: [0x52, 0x49, 0x46, 0x46] },
];
export function inspectFileHeader(bytes: Uint8Array, declaredMime: string) {
  const match = MAGIC_SIGS.find((s) => s.bytes.every((b, i) => bytes[i] === b));
  const hexHeader = Array.from(bytes.slice(0, 32)).map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
  const detectedMime = match?.mime ?? 'application/octet-stream';
  return {
    detectedLabel: match?.label ?? 'Binario genérico / texto',
    detectedMime,
    declaredMime: declaredMime || '(vacío)',
    mismatch: Boolean(match && declaredMime && declaredMime !== detectedMime),
    hexHeader,
  };
}