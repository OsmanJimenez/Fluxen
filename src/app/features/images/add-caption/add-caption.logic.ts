import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export interface CaptionBarOptions {
  readonly text: string;
  readonly position: 'top' | 'bottom';
  readonly barHeightPx: number;
  readonly fontSizePx: number;
  readonly bgColor: string;
  readonly textColor: string;
  readonly align: 'left' | 'center' | 'right';
  readonly format: CanvasOutputFormat;
}

export function computeCaptionedHeight(imageHeight: number, barHeightPx: number): number {
  return imageHeight + Math.max(24, Math.round(barHeightPx));
}

export async function renderCaptionedImage(
  file: File,
  options: CaptionBarOptions,
): Promise<Blob> {
  const decoded = await decodeImageFile(file);
  try {
    const barH = Math.max(24, Math.round(options.barHeightPx));
    const totalW = decoded.width;
    const totalH = computeCaptionedHeight(decoded.height, barH);

    const canvas = document.createElement('canvas');
    canvas.width = totalW;
    canvas.height = totalH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    const imgY = options.position === 'top' ? barH : 0;
    const barY = options.position === 'top' ? 0 : decoded.height;

    ctx.fillStyle = options.bgColor;
    ctx.fillRect(0, barY, totalW, barH);
    ctx.drawImage(decoded.source, 0, imgY, decoded.width, decoded.height);

    ctx.fillStyle = options.textColor;
    ctx.font = `600 ${Math.max(12, Math.round(options.fontSizePx))}px system-ui, -apple-system, sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = options.align;

    const pad = Math.round(totalW * 0.04);
    const textX =
      options.align === 'left'
        ? pad
        : options.align === 'right'
          ? totalW - pad
          : totalW / 2;

    ctx.fillText(options.text || '', textX, barY + barH / 2, totalW - pad * 2);
    return await canvasToBlob(canvas, options.format, 0.92);
  } finally {
    decoded.dispose();
  }
}
