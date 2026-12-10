import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export interface FlipOptions {
  readonly horizontal: boolean;
  readonly vertical: boolean;
}

/**
 * Pure RGBA pixel-level flip used for deterministic unit verification.
 */
export function flipRgbaBuffer(
  src: Uint8ClampedArray,
  width: number,
  height: number,
  options: FlipOptions,
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src.length);
  for (let y = 0; y < height; y++) {
    const destY = options.vertical ? height - 1 - y : y;
    for (let x = 0; x < width; x++) {
      const destX = options.horizontal ? width - 1 - x : x;
      const srcIdx = (y * width + x) * 4;
      const dstIdx = (destY * width + destX) * 4;
      out[dstIdx] = src[srcIdx];
      out[dstIdx + 1] = src[srcIdx + 1];
      out[dstIdx + 2] = src[srcIdx + 2];
      out[dstIdx + 3] = src[srcIdx + 3];
    }
  }
  return out;
}

export async function flipImageFile(
  file: File,
  options: FlipOptions,
  format: CanvasOutputFormat = 'png',
): Promise<Blob> {
  const decoded = await decodeImageFile(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = decoded.width;
    canvas.height = decoded.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    if (format === 'jpg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, decoded.width, decoded.height);
    }

    ctx.save();
    ctx.translate(options.horizontal ? decoded.width : 0, options.vertical ? decoded.height : 0);
    ctx.scale(options.horizontal ? -1 : 1, options.vertical ? -1 : 1);
    ctx.drawImage(decoded.source, 0, 0);
    ctx.restore();

    return await canvasToBlob(canvas, format, 0.92);
  } finally {
    decoded.dispose();
  }
}
