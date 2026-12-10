import { CanvasOutputFormat, canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';

export type RightAngle = 0 | 90 | 180 | 270;

export interface ImageRotateOptions {
  readonly angle: RightAngle;
  readonly flipHorizontal: boolean;
  readonly flipVertical: boolean;
  readonly format: CanvasOutputFormat;
}

export function normalizeRightAngle(angle: number): RightAngle {
  const norm = ((Math.round(angle) % 360) + 360) % 360;
  if (norm === 0 || norm === 90 || norm === 180 || norm === 270) return norm;
  throw new Error(`Ángulo no soportado (${angle}°). Usa múltiplos de 90° (0, 90, 180, 270).`);
}

export function computeRotatedDimensions(
  width: number,
  height: number,
  angle: RightAngle
): { width: number; height: number } {
  if (width < 1 || height < 1) throw new Error('Dimensiones de imagen inválidas.');
  return angle === 90 || angle === 270
    ? { width: height, height: width }
    : { width, height };
}

export async function rotateImageFile(
  file: File,
  options: ImageRotateOptions
): Promise<{ blob: Blob; width: number; height: number }> {
  const angle = normalizeRightAngle(options.angle);
  const decoded = await decodeImageFile(file);
  try {
    const outDims = computeRotatedDimensions(decoded.width, decoded.height, angle);
    const canvas = document.createElement('canvas');
    canvas.width = outDims.width;
    canvas.height = outDims.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D de Canvas no disponible.');

    if (options.format === 'jpg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((angle * Math.PI) / 180);
    ctx.scale(options.flipHorizontal ? -1 : 1, options.flipVertical ? -1 : 1);
    ctx.drawImage(decoded.source, -decoded.width / 2, -decoded.height / 2, decoded.width, decoded.height);

    const blob = await canvasToBlob(canvas, options.format, 0.92);
    return { blob, width: canvas.width, height: canvas.height };
  } finally {
    decoded.dispose();
  }
}
