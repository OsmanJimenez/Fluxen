export type CanvasOutputFormat = 'png' | 'jpg' | 'webp';

export interface DecodedImageHandle {
  readonly source: CanvasImageSource;
  readonly width: number;
  readonly height: number;
  dispose(): void;
}

export async function decodeImageFile(file: File): Promise<DecodedImageHandle> {
  if (typeof createImageBitmap === 'function') {
    const bitmap = await createImageBitmap(file);
    return {
      source: bitmap,
      width: bitmap.width,
      height: bitmap.height,
      dispose: () => bitmap.close(),
    };
  }

  const url = URL.createObjectURL(file);
  return new Promise<DecodedImageHandle>((resolve, reject) => {
    const img = new Image();
    img.onload = () =>
      resolve({
        source: img,
        width: img.naturalWidth,
        height: img.naturalHeight,
        dispose: () => URL.revokeObjectURL(url),
      });
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`No se pudo decodificar la imagen "${file.name}".`));
    };
    img.src = url;
  });
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: CanvasOutputFormat,
  quality = 0.92
): Promise<Blob> {
  const mime = format === 'jpg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png';
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error(`No se pudo codificar el canvas como ${format.toUpperCase()}.`));
          return;
        }
        resolve(blob);
      },
      mime,
      format === 'png' ? undefined : Math.max(0.1, Math.min(1, quality))
    );
  });
}
