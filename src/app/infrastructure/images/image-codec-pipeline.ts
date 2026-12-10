import { CanvasOutputFormat, canvasToBlob, decodeImageFile } from './canvas-io';

export interface CanvasTransformSpec {
  readonly format: CanvasOutputFormat;
  readonly quality?: number;
  readonly background?: string;
  readonly maxWidth?: number;
  readonly targetWidth?: number;
  readonly targetHeight?: number;
  readonly scalePercent?: number;
  readonly rotateDeg?: 0 | 90 | 180 | 270;
  readonly flipH?: boolean;
  readonly flipV?: boolean;
  readonly cropAspectRatio?: number;
}

export interface CanvasTransformOutput {
  readonly blob: Blob;
  readonly width: number;
  readonly height: number;
  readonly originalBytes: number;
  readonly outputBytes: number;
  readonly format: CanvasOutputFormat;
}

export function computeCenterCropRect(
  srcW: number,
  srcH: number,
  targetRatio: number,
): { sx: number; sy: number; sw: number; sh: number } {
  if (!Number.isFinite(targetRatio) || targetRatio <= 0) {
    return { sx: 0, sy: 0, sw: srcW, sh: srcH };
  }
  const currentRatio = srcW / srcH;
  if (Math.abs(currentRatio - targetRatio) < 0.001) {
    return { sx: 0, sy: 0, sw: srcW, sh: srcH };
  }
  if (currentRatio > targetRatio) {
    const sw = Math.max(1, Math.round(srcH * targetRatio));
    return { sx: Math.round((srcW - sw) / 2), sy: 0, sw, sh: srcH };
  }
  const sh = Math.max(1, Math.round(srcW / targetRatio));
  return { sx: 0, sy: Math.round((srcH - sh) / 2), sw: srcW, sh };
}

export function computeOutputSize(
  srcW: number,
  srcH: number,
  spec: Pick<CanvasTransformSpec, 'maxWidth' | 'targetWidth' | 'targetHeight' | 'scalePercent'>,
): { width: number; height: number } {
  if (spec.targetWidth && spec.targetHeight) {
    return {
      width: Math.max(1, Math.round(spec.targetWidth)),
      height: Math.max(1, Math.round(spec.targetHeight)),
    };
  }
  if (spec.targetWidth && spec.targetWidth > 0) {
    const scale = spec.targetWidth / srcW;
    return {
      width: Math.max(1, Math.round(spec.targetWidth)),
      height: Math.max(1, Math.round(srcH * scale)),
    };
  }
  if (spec.targetHeight && spec.targetHeight > 0) {
    const scale = spec.targetHeight / srcH;
    return {
      width: Math.max(1, Math.round(srcW * scale)),
      height: Math.max(1, Math.round(spec.targetHeight)),
    };
  }
  if (spec.scalePercent && spec.scalePercent > 0 && spec.scalePercent !== 100) {
    const f = spec.scalePercent / 100;
    return {
      width: Math.max(1, Math.round(srcW * f)),
      height: Math.max(1, Math.round(srcH * f)),
    };
  }
  if (spec.maxWidth && spec.maxWidth > 0 && srcW > spec.maxWidth) {
    const scale = spec.maxWidth / srcW;
    return {
      width: Math.max(1, Math.round(spec.maxWidth)),
      height: Math.max(1, Math.round(srcH * scale)),
    };
  }
  return { width: srcW, height: srcH };
}

export async function transformImageCanvas(
  file: File,
  spec: CanvasTransformSpec,
): Promise<CanvasTransformOutput> {
  const decoded = await decodeImageFile(file);
  try {
    const crop = spec.cropAspectRatio
      ? computeCenterCropRect(decoded.width, decoded.height, spec.cropAspectRatio)
      : { sx: 0, sy: 0, sw: decoded.width, sh: decoded.height };

    const scaled = computeOutputSize(crop.sw, crop.sh, spec);
    const rot = spec.rotateDeg ?? 0;
    const swapped = rot === 90 || rot === 270;
    const outW = swapped ? scaled.height : scaled.width;
    const outH = swapped ? scaled.width : scaled.height;

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (spec.format === 'jpg') {
      ctx.fillStyle = spec.background || '#ffffff';
      ctx.fillRect(0, 0, outW, outH);
    }

    ctx.save();
    ctx.translate(outW / 2, outH / 2);
    if (rot !== 0) ctx.rotate((rot * Math.PI) / 180);
    ctx.scale(spec.flipH ? -1 : 1, spec.flipV ? -1 : 1);
    ctx.drawImage(
      decoded.source,
      crop.sx,
      crop.sy,
      crop.sw,
      crop.sh,
      -scaled.width / 2,
      -scaled.height / 2,
      scaled.width,
      scaled.height,
    );
    ctx.restore();

    const blob = await canvasToBlob(canvas, spec.format, spec.quality ?? 0.9);
    return {
      blob,
      width: outW,
      height: outH,
      originalBytes: file.size,
      outputBytes: blob.size,
      format: spec.format,
    };
  } finally {
    decoded.dispose();
  }
}
