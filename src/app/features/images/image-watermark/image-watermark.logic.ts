import { replaceExtension } from '../../../infrastructure/files/file-download';
import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';
import { BatchImageItemResult } from '../../../shared/shells/image-batch-runner.component';

export type WatermarkPlacement = 'tiled' | 'center' | 'bottom-right' | 'bottom-left' | 'top-right';

export interface WatermarkOptions {
  readonly text: string;
  readonly placement: WatermarkPlacement;
  readonly fontSizePx: number;
  readonly opacity: number;
  readonly color: string;
  readonly angleDeg: number;
  readonly format: CanvasOutputFormat;
}

export function resolveWatermarkAnchor(
  width: number,
  height: number,
  placement: Exclude<WatermarkPlacement, 'tiled'>,
): { x: number; y: number; align: CanvasTextAlign; baseline: CanvasTextBaseline } {
  const pad = Math.round(Math.min(width, height) * 0.04);
  switch (placement) {
    case 'bottom-right':
      return { x: width - pad, y: height - pad, align: 'right', baseline: 'bottom' };
    case 'bottom-left':
      return { x: pad, y: height - pad, align: 'left', baseline: 'bottom' };
    case 'top-right':
      return { x: width - pad, y: pad, align: 'right', baseline: 'top' };
    default:
      return { x: width / 2, y: height / 2, align: 'center', baseline: 'middle' };
  }
}

export async function applyWatermarkToFile(
  file: File,
  options: WatermarkOptions,
): Promise<BatchImageItemResult> {
  const decoded = await decodeImageFile(file);
  try {
    const w = decoded.width;
    const h = decoded.height;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    ctx.drawImage(decoded.source, 0, 0, w, h);

    const text = options.text.trim() || '© Fluxen';
    const fontSize = Math.max(12, Math.round(options.fontSizePx));
    ctx.save();
    ctx.globalAlpha = Math.max(0.05, Math.min(1, options.opacity));
    ctx.fillStyle = options.color;
    ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;

    if (options.placement === 'tiled') {
      const stepX = Math.max(fontSize * 5, Math.round(ctx.measureText(text).width + fontSize * 2.2));
      const stepY = Math.max(fontSize * 3.5, 110);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.translate(w / 2, h / 2);
      ctx.rotate((options.angleDeg * Math.PI) / 180);
      const diag = Math.hypot(w, h);
      for (let y = -diag; y <= diag; y += stepY) {
        for (let x = -diag; x <= diag; x += stepX) {
          ctx.fillText(text, x, y);
        }
      }
    } else {
      const anchor = resolveWatermarkAnchor(w, h, options.placement);
      ctx.textAlign = anchor.align;
      ctx.textBaseline = anchor.baseline;
      ctx.fillText(text, anchor.x, anchor.y);
    }
    ctx.restore();

    const blob = await canvasToBlob(canvas, options.format, 0.92);
    return {
      outputName: replaceExtension(file.name, options.format),
      blob,
      width: w,
      height: h,
      originalBytes: file.size,
      outputBytes: blob.size,
    };
  } finally {
    decoded.dispose();
  }
}
