import { CanvasOutputFormat, canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';

export interface PixelCropRect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface ImageCropOptions {
  readonly rect: PixelCropRect;
  readonly format: CanvasOutputFormat;
  readonly quality?: number;
}

export function clampCropRect(
  rect: PixelCropRect,
  imageWidth: number,
  imageHeight: number
): PixelCropRect {
  if (imageWidth < 1 || imageHeight < 1) {
    throw new Error('Dimensiones de imagen inválidas.');
  }
  const x = Math.max(0, Math.min(imageWidth - 1, Math.round(rect.x)));
  const y = Math.max(0, Math.min(imageHeight - 1, Math.round(rect.y)));
  const width = Math.max(1, Math.min(imageWidth - x, Math.round(rect.width)));
  const height = Math.max(1, Math.min(imageHeight - y, Math.round(rect.height)));
  return { x, y, width, height };
}

export function computePresetCropRect(
  imageWidth: number,
  imageHeight: number,
  aspectRatio: number | null
): PixelCropRect {
  if (!aspectRatio || aspectRatio <= 0) {
    const padX = Math.round(imageWidth * 0.1);
    const padY = Math.round(imageHeight * 0.1);
    return clampCropRect(
      { x: padX, y: padY, width: imageWidth - padX * 2, height: imageHeight - padY * 2 },
      imageWidth,
      imageHeight
    );
  }
  let targetW = imageWidth;
  let targetH = Math.round(targetW / aspectRatio);
  if (targetH > imageHeight) {
    targetH = imageHeight;
    targetW = Math.round(targetH * aspectRatio);
  }
  const x = Math.round((imageWidth - targetW) / 2);
  const y = Math.round((imageHeight - targetH) / 2);
  return clampCropRect({ x, y, width: targetW, height: targetH }, imageWidth, imageHeight);
}

export async function cropImageFile(
  file: File,
  options: ImageCropOptions
): Promise<{ blob: Blob; rect: PixelCropRect }> {
  const decoded = await decodeImageFile(file);
  try {
    const safeRect = clampCropRect(options.rect, decoded.width, decoded.height);
    const canvas = document.createElement('canvas');
    canvas.width = safeRect.width;
    canvas.height = safeRect.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D de Canvas no disponible.');

    if (options.format === 'jpg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, safeRect.width, safeRect.height);
    }
    ctx.drawImage(
      decoded.source,
      safeRect.x,
      safeRect.y,
      safeRect.width,
      safeRect.height,
      0,
      0,
      safeRect.width,
      safeRect.height
    );
    const blob = await canvasToBlob(canvas, options.format, options.quality ?? 0.92);
    return { blob, rect: safeRect };
  } finally {
    decoded.dispose();
  }
}
