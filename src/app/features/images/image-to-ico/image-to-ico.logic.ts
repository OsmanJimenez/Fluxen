import { canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';
import { IcoPngFrame, encodeMultiSizeIco } from '../../../infrastructure/images/ico-encoder';

export const STANDARD_ICO_SIZES: readonly number[] = [16, 32, 48, 64, 128, 256];

export function packIcoFrames(frames: readonly IcoPngFrame[]): Uint8Array {
  return encodeMultiSizeIco(frames);
}

export async function convertImageToIco(
  file: File,
  sizes: readonly number[],
): Promise<Blob> {
  const validSizes = Array.from(new Set(sizes.filter((s) => s >= 16 && s <= 256))).sort((a, b) => a - b);
  if (validSizes.length === 0) {
    throw new Error('Selecciona al menos un tamaño de icono (16–256 px).');
  }

  const decoded = await decodeImageFile(file);
  try {
    const frames: IcoPngFrame[] = [];
    for (const size of validSizes) {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Contexto 2D no disponible.');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.clearRect(0, 0, size, size);

      const scale = Math.min(size / decoded.width, size / decoded.height);
      const dw = Math.round(decoded.width * scale);
      const dh = Math.round(decoded.height * scale);
      ctx.drawImage(
        decoded.source,
        Math.round((size - dw) / 2),
        Math.round((size - dh) / 2),
        dw,
        dh,
      );

      const pngBlob = await canvasToBlob(canvas, 'png');
      const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
      frames.push({ size, pngBytes });
    }

    const icoBytes = packIcoFrames(frames);
    return new Blob([icoBytes as BlobPart], { type: 'image/x-icon' });
  } finally {
    decoded.dispose();
  }
}
