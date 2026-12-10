import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export interface ImageCompressOptions {
  readonly format: CanvasOutputFormat;
  readonly quality: number;
  readonly maxWidth?: number;
  readonly jpgBackground?: string;
}

export interface CompressionSavings {
  readonly originalBytes: number;
  readonly outputBytes: number;
  readonly savedBytes: number;
  readonly savedPercent: number;
  readonly reduced: boolean;
}

export interface ImageCompressResult {
  readonly blob: Blob;
  readonly width: number;
  readonly height: number;
  readonly format: CanvasOutputFormat;
  readonly savings: CompressionSavings;
}

export function computeCompressionSavings(
  originalBytes: number,
  outputBytes: number,
): CompressionSavings {
  if (!Number.isFinite(originalBytes) || originalBytes <= 0) {
    throw new Error('El tamaño original debe ser mayor que 0 bytes.');
  }
  const safeOut = Math.max(0, Math.round(outputBytes));
  const savedBytes = originalBytes - safeOut;
  const savedPercent = Number(((savedBytes / originalBytes) * 100).toFixed(1));
  return {
    originalBytes,
    outputBytes: safeOut,
    savedBytes,
    savedPercent,
    reduced: savedBytes > 0,
  };
}

export function computeTargetDimensions(
  srcW: number,
  srcH: number,
  maxWidth?: number,
): { width: number; height: number } {
  if (!maxWidth || maxWidth <= 0 || srcW <= maxWidth) {
    return { width: srcW, height: srcH };
  }
  const scale = maxWidth / srcW;
  return {
    width: Math.max(1, Math.round(srcW * scale)),
    height: Math.max(1, Math.round(srcH * scale)),
  };
}

export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

export async function compressImageFile(
  file: File,
  options: ImageCompressOptions,
): Promise<ImageCompressResult> {
  const decoded = await decodeImageFile(file);
  try {
    const dims = computeTargetDimensions(decoded.width, decoded.height, options.maxWidth);
    const canvas = document.createElement('canvas');
    canvas.width = dims.width;
    canvas.height = dims.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No se pudo inicializar el contexto 2D de Canvas.');

    if (options.format === 'jpg') {
      ctx.fillStyle = options.jpgBackground || '#ffffff';
      ctx.fillRect(0, 0, dims.width, dims.height);
    }
    ctx.drawImage(decoded.source, 0, 0, dims.width, dims.height);

    const blob = await canvasToBlob(canvas, options.format, options.quality);
    return {
      blob,
      width: dims.width,
      height: dims.height,
      format: options.format,
      savings: computeCompressionSavings(file.size, blob.size),
    };
  } finally {
    decoded.dispose();
  }
}
