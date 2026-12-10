import { CanvasOutputFormat, canvasToBlob, decodeImageFile } from './canvas-io';

export interface StitchOptions {
  readonly direction: 'horizontal' | 'vertical';
  readonly gapPx: number;
  readonly bgColor: string;
  readonly align: 'start' | 'center' | 'end';
  readonly format: CanvasOutputFormat;
}

export interface StitchedLayoutMetrics {
  readonly width: number;
  readonly height: number;
}

export function computeStitchedCanvasSize(
  sizes: ReadonlyArray<{ width: number; height: number }>,
  direction: 'horizontal' | 'vertical',
  gapPx: number,
): StitchedLayoutMetrics {
  if (sizes.length === 0) {
    throw new Error('Se requiere al menos una imagen para combinar.');
  }
  const gap = Math.max(0, Math.round(gapPx));
  const totalGap = gap * (sizes.length - 1);
  if (direction === 'horizontal') {
    return {
      width: sizes.reduce((sum, s) => sum + s.width, 0) + totalGap,
      height: Math.max(...sizes.map((s) => s.height)),
    };
  }
  return {
    width: Math.max(...sizes.map((s) => s.width)),
    height: sizes.reduce((sum, s) => sum + s.height, 0) + totalGap,
  };
}

export async function stitchImageFiles(
  files: readonly File[],
  options: StitchOptions,
): Promise<{ blob: Blob; width: number; height: number }> {
  if (files.length < 2) {
    throw new Error('Selecciona al menos 2 imágenes para unir.');
  }
  const decoded = await Promise.all(files.map((f) => decodeImageFile(f)));
  try {
    const gap = Math.max(0, Math.round(options.gapPx));
    const dims = computeStitchedCanvasSize(decoded, options.direction, gap);
    const canvas = document.createElement('canvas');
    canvas.width = dims.width;
    canvas.height = dims.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    ctx.fillStyle = options.bgColor;
    ctx.fillRect(0, 0, dims.width, dims.height);

    let cursor = 0;
    for (const img of decoded) {
      if (options.direction === 'horizontal') {
        const y =
          options.align === 'start'
            ? 0
            : options.align === 'end'
              ? dims.height - img.height
              : Math.round((dims.height - img.height) / 2);
        ctx.drawImage(img.source, cursor, y, img.width, img.height);
        cursor += img.width + gap;
      } else {
        const x =
          options.align === 'start'
            ? 0
            : options.align === 'end'
              ? dims.width - img.width
              : Math.round((dims.width - img.width) / 2);
        ctx.drawImage(img.source, x, cursor, img.width, img.height);
        cursor += img.height + gap;
      }
    }

    const blob = await canvasToBlob(canvas, options.format, 0.92);
    return { blob, width: dims.width, height: dims.height };
  } finally {
    decoded.forEach((d) => d.dispose());
  }
}
