import { canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';

export interface CircleCropOptions {
  readonly outputSize: number;
  readonly zoom: number;
  readonly offsetXPct: number;
  readonly offsetYPct: number;
  readonly ringWidthPx: number;
  readonly ringColor: string;
}

export interface CircleDrawRect {
  readonly dx: number;
  readonly dy: number;
  readonly dw: number;
  readonly dh: number;
}

export function computeCircleDrawRect(
  srcW: number,
  srcH: number,
  outputSize: number,
  zoom: number,
  offsetXPct: number,
  offsetYPct: number,
): CircleDrawRect {
  const safeZoom = Math.max(1, Math.min(4, zoom));
  const coverScale = Math.max(outputSize / srcW, outputSize / srcH) * safeZoom;
  const dw = srcW * coverScale;
  const dh = srcH * coverScale;
  const maxShiftX = Math.max(0, (dw - outputSize) / 2);
  const maxShiftY = Math.max(0, (dh - outputSize) / 2);
  const shiftX = (Math.max(-100, Math.min(100, offsetXPct)) / 100) * maxShiftX;
  const shiftY = (Math.max(-100, Math.min(100, offsetYPct)) / 100) * maxShiftY;

  return {
    dx: (outputSize - dw) / 2 + shiftX,
    dy: (outputSize - dh) / 2 + shiftY,
    dw,
    dh,
  };
}

export async function renderCircleCrop(
  file: File,
  options: CircleCropOptions,
): Promise<Blob> {
  const size = Math.max(64, Math.min(2048, Math.round(options.outputSize)));
  const decoded = await decodeImageFile(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    const rect = computeCircleDrawRect(
      decoded.width,
      decoded.height,
      size,
      options.zoom,
      options.offsetXPct,
      options.offsetYPct,
    );
    ctx.drawImage(decoded.source, rect.dx, rect.dy, rect.dw, rect.dh);
    ctx.restore();

    if (options.ringWidthPx > 0) {
      const rw = Math.min(options.ringWidthPx, size / 8);
      ctx.strokeStyle = options.ringColor;
      ctx.lineWidth = rw;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - rw / 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    return await canvasToBlob(canvas, 'png');
  } finally {
    decoded.dispose();
  }
}
