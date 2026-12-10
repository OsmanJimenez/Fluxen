export interface PdfVersionReport {
  readonly version: string;
  readonly isEncrypted: boolean;
  readonly isLinearized: boolean;
  readonly isTagged: boolean;
  readonly hasAcroForm: boolean;
  readonly byteSize: number;
}

export function inspectPdfVersionBytes(bytes: Uint8Array): PdfVersionReport {
  const headerSlice = new TextDecoder('latin1').decode(bytes.subarray(0, Math.min(bytes.length, 1024)));
  const verMatch = /%PDF-(\d+\.\d+)/.exec(headerSlice);
  if (!verMatch) {
    throw new Error('El archivo no comienza con un encabezado %PDF válido.');
  }
  const fullLatin1 = new TextDecoder('latin1').decode(bytes);
  return {
    version: verMatch[1],
    isEncrypted: /\/Encrypt\b/.test(fullLatin1),
    isLinearized: /\/Linearized\b/.test(headerSlice),
    isTagged: /\/StructTreeRoot\b/.test(fullLatin1),
    hasAcroForm: /\/AcroForm\b/.test(fullLatin1),
    byteSize: bytes.byteLength,
  };
}
