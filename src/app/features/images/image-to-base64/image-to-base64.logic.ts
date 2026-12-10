export interface Base64ImageOutput {
  readonly fileName: string;
  readonly mimeType: string;
  readonly originalBytes: number;
  readonly base64Length: number;
  readonly dataUri: string;
  readonly rawBase64: string;
  readonly htmlTag: string;
  readonly cssRule: string;
}

export function buildBase64Output(
  fileName: string,
  mimeType: string,
  originalBytes: number,
  dataUri: string,
): Base64ImageOutput {
  const commaIdx = dataUri.indexOf(',');
  const rawBase64 = commaIdx >= 0 ? dataUri.slice(commaIdx + 1) : dataUri;
  const safeAlt = fileName.replace(/"/g, '&quot;');

  return {
    fileName,
    mimeType: mimeType || 'application/octet-stream',
    originalBytes,
    base64Length: rawBase64.length,
    dataUri,
    rawBase64,
    htmlTag: `<img src="${dataUri}" alt="${safeAlt}" />`,
    cssRule: `background-image: url("${dataUri}");`,
  };
}

export function encodeFileToBase64(file: File): Promise<Base64ImageOutput> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      resolve(buildBase64Output(file.name, file.type, file.size, result));
    };
    reader.onerror = () => reject(new Error('No se pudo codificar la imagen a Base64.'));
    reader.readAsDataURL(file);
  });
}
