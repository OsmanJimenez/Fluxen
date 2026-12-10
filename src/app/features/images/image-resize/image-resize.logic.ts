import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export interface ResizeDimensions {
  readonly width: number;
  readonly height: number;
}

export const RESIZE_PRESETS: ReadonlyArray<{ label: string; width: number; height: number }> = [
  { label: 'Full HD (1920×1080)', width: 1920, height: 1080 },
  { label: 'HD (1280×720)', width: 1280, height: 720 },
  { label: 'Cuadrado (1080×1080)', width: 1080, height: 1080 },
  { label: 'Web (800×600)', width: 800, height: 600 },
  { label: 'Icono (512×512)', width: 512, height: 512 },
];

export function computeLockedHeight(
  targetWidth: number,
  origWidth: number,
  origHeight: number,
): number {
  if (origWidth <= 0 || origHeight <= 0 || targetWidth <= 0) {
    throw new Error('Las dimensiones deben ser positivas.');
  }
  return Math.max(1, Math.round((targetWidth * origHeight) / origWidth));
}

export function computeLockedWidth(
  targetHeight: number,
  origWidth: number,
  origHeight: number,
): number {
  if (origWidth <= 0 || origHeight <= 0 || targetHeight <= 0) {
    throw new Error('Las dimensiones deben ser positivas.');
  }
  return Math.max(1, Math.round((targetHeight * origWidth) / origHeight));
}

export function scaleByPercent(
  origWidth: number,
  origHeight: number,
  percent: number,
): ResizeDimensions {
  if (!Number.isFinite(percent) || percent <= 0) {
    throw new Error('El porcentaje debe ser mayor que 0.');
  }
  const factor = percent / 100;
  return {
    width: Math.max(1, Math.round(origWidth * factor)),
    height: Math.max(1, Math.round(origHeight * factor)),
  };
}

export async function resizeImageFile(
  file: File,
  width: number,
  height: number,
  format: CanvasOutputFormat,
  quality = 0.92,
): Promise<{ blob: Blob; width: number; height: number }> {
  const safeW = Math.max(1, Math.min(16384, Math.round(width)));
  const safeH = Math.max(1, Math.min(16384, Math.round(height)));

  const decoded = await decodeImageFile(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = safeW;
    canvas.height = safeH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (format === 'jpg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, safeW, safeH);
    }
    ctx.drawImage(decoded.source, 0, 0, safeW, safeH);

    const blob = await canvasToBlob(canvas, format, quality);
    return { blob, width: safeW, height: safeH };
  } finally {
    decoded.dispose();
  }
}
