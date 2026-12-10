import { canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';

export interface RoundedCornersOptions {
  readonly radiusPercent: number;
  readonly borderWidthPx: number;
  readonly borderColor: string;
}

export function computeCornerRadiusPx(
  width: number,
  height: number,
  radiusPercent: number,
): number {
  const maxR = Math.min(width, height) / 2;
  const clampedPct = Math.max(0, Math.min(50, radiusPercent));
  return Math.round((clampedPct / 50) * maxR);
}

export async function applyRoundedCorners(
  file: File,
  options: RoundedCornersOptions,
): Promise<{ blob: Blob; width: number; height: number; radiusPx: number }> {
  const decoded = await decodeImageFile(file);
  try {
    const w = decoded.width;
    const h = decoded.height;
    const r = computeCornerRadiusPx(w, h, options.radiusPercent);

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(w - r, 0);
    ctx.quadraticCurveTo(w, 0, w, r);
    ctx.lineTo(w, h - r);
    ctx.quadraticCurveTo(w, h, w - r, h);
    ctx.lineTo(r, h);
    ctx.quadraticCurveTo(0, h, 0, h - r);
    ctx.lineTo(0, r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(decoded.source, 0, 0, w, h);
    ctx.restore();

    if (options.borderWidthPx > 0) {
      const bw = Math.min(options.borderWidthPx, Math.min(w, h) / 4);
      ctx.strokeStyle = options.borderColor;
      ctx.lineWidth = bw;
      const half = bw / 2;
      const br = Math.max(0, r - half);
      ctx.beginPath();
      ctx.moveTo(half + br, half);
      ctx.lineTo(w - half - br, half);
      ctx.quadraticCurveTo(w - half, half, w - half, half + br);
      ctx.lineTo(w - half, h - half - br);
      ctx.quadraticCurveTo(w - half, h - half, w - half - br, h - half);
      ctx.lineTo(half + br, h - half);
      ctx.quadraticCurveTo(half, h - half, half, h - half - br);
      ctx.lineTo(half, half + br);
      ctx.quadraticCurveTo(half, half, half + br, half);
      ctx.closePath();
      ctx.stroke();
    }

    const blob = await canvasToBlob(canvas, 'png');
    return { blob, width: w, height: h, radiusPx: r };
  } finally {
    decoded.dispose();
  }
}
