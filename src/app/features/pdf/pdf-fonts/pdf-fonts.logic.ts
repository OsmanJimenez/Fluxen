export interface PdfFontEntry {
  readonly baseFont: string;
  readonly isSubset: boolean;
  readonly cleanName: string;
}

export function scanPdfFontsFromBytes(bytes: Uint8Array): PdfFontEntry[] {
  const text = new TextDecoder('latin1').decode(bytes);
  const matches = Array.from(text.matchAll(/\/BaseFont\s*\/([^\s\/\[\]<>()]+)/g)).map((m) => m[1]);
  const unique = Array.from(new Set(matches));
  return unique.map((raw) => {
    const subsetMatch = /^[A-Z]{6}\+(.+)$/.exec(raw);
    return {
      baseFont: raw,
      isSubset: Boolean(subsetMatch),
      cleanName: subsetMatch ? subsetMatch[1] : raw,
    };
  });
}
