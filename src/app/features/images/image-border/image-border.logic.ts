import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export interface ImageBorderOptions {
  readonly paddingPx: number;
  readonly borderWidthPx: number;
  readonly borderColor: string;
  readonly bgColor: string;
  readonly radiusPx: number;
  readonly shadowBlurPx: number;
  readonly format: CanvasOutputFormat;
}

export function computeFramedDimensions(
  imgW: number,
  imgH: number,
  paddingPx: number,
): { width: number; height: number } {
  const pad = Math.max(0, Math.round(paddingPx));
  return { width: imgW + pad * 2, height: imgH + pad * 2 };
}

export async function renderFramedImage(
  file: File,
  options: ImageBorderOptions,
): Promise<Blob> {
  const decoded = await decodeImageFile(file);
  try {
    const pad = Math.max(0, Math.round(options.paddingPx));
    const dims = computeFramedDimensions(decoded.width, decoded.height, pad);
    const canvas = document.createElement('canvas');
    canvas.width = dims.width;
    canvas.height = dims.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    ctx.fillStyle = options.bgColor;
    ctx.fillRect(0, 0, dims.width, dims.height);

    const r = Math.max(0, Math.min(Math.min(decoded.width, decoded.height) / 2, Math.round(options.radiusPx)));

    const traceRoundRect = (x: number, y: number, w: number, h: number, rad: number) => {
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
      ctx.lineTo(x + rad, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
      ctx.lineTo(x, y + rad);
      ctx.quadraticCurveTo(x, y, x + rad, y);
      ctx.closePath();
    };

    if (options.shadowBlurPx > 0) {
      ctx.save();
      ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
      ctx.shadowBlur = options.shadowBlurPx;
      ctx.shadowOffsetY = Math.round(options.shadowBlurPx * 0.35);
      ctx.fillStyle = options.borderColor;
      traceRoundRect(pad, pad, decoded.width, decoded.height, r);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    traceRoundRect(pad, pad, decoded.width, decoded.height, r);
    ctx.clip();
    ctx.drawImage(decoded.source, pad, pad, decoded.width, decoded.height);
    ctx.restore();

    if (options.borderWidthPx > 0) {
      ctx.strokeStyle = options.borderColor;
      ctx.lineWidth = options.borderWidthPx;
      traceRoundRect(pad, pad, decoded.width, decoded.height, r);
      ctx.stroke();
    }

    return await canvasToBlob(canvas, options.format, 0.92);
  } finally {
    decoded.dispose();
  }
}
