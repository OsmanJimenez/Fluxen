import { canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';

export interface PixelDiffResult {
  readonly diffRgba: Uint8ClampedArray;
  readonly changedPixels: number;
  readonly totalPixels: number;
  readonly diffPercent: number;
}

export function computePixelDiffRgba(
  a: Uint8ClampedArray,
  b: Uint8ClampedArray,
  threshold = 12,
): PixelDiffResult {
  const len = Math.min(a.length, b.length);
  const diffRgba = new Uint8ClampedArray(len);
  const totalPixels = Math.floor(len / 4);
  let changedPixels = 0;

  for (let i = 0; i < len; i += 4) {
    const dr = Math.abs(a[i] - b[i]);
    const dg = Math.abs(a[i + 1] - b[i + 1]);
    const db = Math.abs(a[i + 2] - b[i + 2]);
    const da = Math.abs(a[i + 3] - b[i + 3]);
    const maxDelta = Math.max(dr, dg, db, da);

    if (maxDelta > threshold) {
      changedPixels++;
      diffRgba[i] = 236; // Magenta highlight
      diffRgba[i + 1] = 72;
      diffRgba[i + 2] = 153;
      diffRgba[i + 3] = 255;
    } else {
      const gray = Math.round((a[i] + a[i + 1] + a[i + 2]) / 3 * 0.35);
      diffRgba[i] = gray;
      diffRgba[i + 1] = gray;
      diffRgba[i + 2] = gray;
      diffRgba[i + 3] = 255;
    }
  }

  return {
    diffRgba,
    changedPixels,
    totalPixels,
    diffPercent: totalPixels > 0 ? Number(((changedPixels / totalPixels) * 100).toFixed(2)) : 0,
  };
}

export async function generateDiffImage(
  fileA: File,
  fileB: File,
  threshold = 12,
): Promise<{ blob: Blob; diffPercent: number; changedPixels: number; totalPixels: number }> {
  const [decA, decB] = await Promise.all([decodeImageFile(fileA), decodeImageFile(fileB)]);
  try {
    const w = Math.max(decA.width, decB.width);
    const h = Math.max(decA.height, decB.height);

    const cA = document.createElement('canvas');
    cA.width = w;
    cA.height = h;
    const ctxA = cA.getContext('2d')!;
    ctxA.drawImage(decA.source, 0, 0, w, h);

    const cB = document.createElement('canvas');
    cB.width = w;
    cB.height = h;
    const ctxB = cB.getContext('2d')!;
    ctxB.drawImage(decB.source, 0, 0, w, h);

    const diff = computePixelDiffRgba(
      ctxA.getImageData(0, 0, w, h).data,
      ctxB.getImageData(0, 0, w, h).data,
      threshold,
    );

    const outCanvas = document.createElement('canvas');
    outCanvas.width = w;
    outCanvas.height = h;
    const outCtx = outCanvas.getContext('2d')!;
    const imgData = outCtx.createImageData(w, h);
    imgData.data.set(diff.diffRgba);
    outCtx.putImageData(imgData, 0, 0);

    const blob = await canvasToBlob(outCanvas, 'png');
    return {
      blob,
      diffPercent: diff.diffPercent,
      changedPixels: diff.changedPixels,
      totalPixels: diff.totalPixels,
    };
  } finally {
    decA.dispose();
    decB.dispose();
  }
}
