export interface PdfColorSpaceReport {
  readonly colorSpaces: readonly string[];
  readonly annotationCount: number;
  readonly hasCmyk: boolean;
  readonly hasRgb: boolean;
}

export function inspectPdfColorSpaces(bytes: Uint8Array): PdfColorSpaceReport {
  const text = new TextDecoder('latin1').decode(bytes);
  const known = ['DeviceRGB', 'DeviceCMYK', 'DeviceGray', 'ICCBased', 'CalRGB', 'CalGray', 'Separation', 'Indexed'];
  const found = known.filter((cs) => new RegExp(`\\/${cs}\\b`).test(text));
  const annotationCount = (text.match(/\/Type\s*\/Annot\b/g) ?? []).length;

  return {
    colorSpaces: found,
    annotationCount,
    hasCmyk: found.includes('DeviceCMYK'),
    hasRgb: found.includes('DeviceRGB'),
  };
}
