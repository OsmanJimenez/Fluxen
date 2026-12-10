import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export interface PhotoEditState {
  readonly brightnessPct: number;
  readonly contrastPct: number;
  readonly saturatePct: number;
  readonly hueDeg: number;
  readonly sepiaPct: number;
  readonly blurPx: number;
  readonly rotateDeg: 0 | 90 | 180 | 270;
  readonly flipH: boolean;
  readonly flipV: boolean;
}

export const DEFAULT_PHOTO_EDIT: PhotoEditState = {
  brightnessPct: 100,
  contrastPct: 100,
  saturatePct: 100,
  hueDeg: 0,
  sepiaPct: 0,
  blurPx: 0,
  rotateDeg: 0,
  flipH: false,
  flipV: false,
};

export function buildPhotoFilterString(state: PhotoEditState): string {
  const parts = [
    `brightness(${state.brightnessPct}%)`,
    `contrast(${state.contrastPct}%)`,
    `saturate(${state.saturatePct}%)`,
    `hue-rotate(${state.hueDeg}deg)`,
    `sepia(${state.sepiaPct}%)`,
  ];
  if (state.blurPx > 0) parts.push(`blur(${state.blurPx}px)`);
  return parts.join(' ');
}

export async function exportEditedPhoto(
  file: File,
  state: PhotoEditState,
  format: CanvasOutputFormat,
): Promise<Blob> {
  const decoded = await decodeImageFile(file);
  try {
    const swapped = state.rotateDeg === 90 || state.rotateDeg === 270;
    const outW = swapped ? decoded.height : decoded.width;
    const outH = swapped ? decoded.width : decoded.height;

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    if (format === 'jpg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, outW, outH);
    }

    ctx.save();
    ctx.filter = buildPhotoFilterString(state);
    ctx.translate(outW / 2, outH / 2);
    ctx.rotate((state.rotateDeg * Math.PI) / 180);
    ctx.scale(state.flipH ? -1 : 1, state.flipV ? -1 : 1);
    ctx.drawImage(decoded.source, -decoded.width / 2, -decoded.height / 2);
    ctx.restore();

    return await canvasToBlob(canvas, format, 0.92);
  } finally {
    decoded.dispose();
  }
}
