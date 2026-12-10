import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export interface TextOverlayOptions {
  readonly text: string;
  readonly xPercent: number;
  readonly yPercent: number;
  readonly fontSizePx: number;
  readonly fontFamily: string;
  readonly fillColor: string;
  readonly strokeColor: string;
  readonly strokeWidthPx: number;
  readonly opacity: number;
  readonly format: CanvasOutputFormat;
}

export function resolveTextCoords(
  width: number,
  height: number,
  xPercent: number,
  yPercent: number,
): { x: number; y: number } {
  const cx = Math.max(0, Math.min(100, xPercent)) / 100;
  const cy = Math.max(0, Math.min(100, yPercent)) / 100;
  return { x: Math.round(width * cx), y: Math.round(height * cy) };
}

export async function renderTextOverlay(
  file: File,
  options: TextOverlayOptions,
): Promise<Blob> {
  const decoded = await decodeImageFile(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = decoded.width;
    canvas.height = decoded.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    ctx.drawImage(decoded.source, 0, 0);
    const { x, y } = resolveTextCoords(decoded.width, decoded.height, options.xPercent, options.yPercent);

    ctx.save();
    ctx.globalAlpha = Math.max(0.05, Math.min(1, options.opacity));
    ctx.font = `700 ${Math.max(12, Math.round(options.fontSizePx))}px ${options.fontFamily}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const lines = (options.text || '').split('\n');
    const lineHeight = Math.round(options.fontSizePx * 1.2);
    const startY = y - ((lines.length - 1) * lineHeight) / 2;

    lines.forEach((line, idx) => {
      const ly = startY + idx * lineHeight;
      if (options.strokeWidthPx > 0) {
        ctx.lineWidth = options.strokeWidthPx;
        ctx.strokeStyle = options.strokeColor;
        ctx.lineJoin = 'round';
        ctx.strokeText(line, x, ly);
      }
      ctx.fillStyle = options.fillColor;
      ctx.fillText(line, x, ly);
    });
    ctx.restore();

    return await canvasToBlob(canvas, options.format, 0.92);
  } finally {
    decoded.dispose();
  }
}
