import { canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';

export interface WebpPreset {
  readonly id: string;
  readonly label: string;
  readonly quality: number;
  readonly maxEdge: number | null;
}

export const WEBP_OPTIMIZER_PRESETS: readonly WebpPreset[] = [
  { id: 'balanced', label: 'Equilibrado (82%, máx. 2048px)', quality: 0.82, maxEdge: 2048 },
  { id: 'fast-web', label: 'Web rápido (74%, máx. 1440px)', quality: 0.74, maxEdge: 1440 },
  { id: 'thumbnail', label: 'Miniatura (70%, máx. 800px)', quality: 0.7, maxEdge: 800 },
  { id: 'high-fidelity', label: 'Alta fidelidad (90%, original)', quality: 0.9, maxEdge: null },
];

export interface WebpOptimizeResult {
  readonly blob: Blob;
  readonly width: number;
  readonly height: number;
  readonly originalBytes: number;
  readonly outputBytes: number;
  readonly savedPercent: number;
}

export function fitWithinMaxEdge(
  width: number,
  height: number,
  maxEdge: number | null,
): { width: number; height: number } {
  if (!maxEdge || maxEdge <= 0) return { width, height };
  const longest = Math.max(width, height);
  if (longest <= maxEdge) return { width, height };
  const ratio = maxEdge / longest;
  return {
    width: Math.max(1, Math.round(width * ratio)),
    height: Math.max(1, Math.round(height * ratio)),
  };
}

export async function optimizeToWebp(file: File, preset: WebpPreset): Promise<WebpOptimizeResult> {
  const decoded = await decodeImageFile(file);
  try {
    const dims = fitWithinMaxEdge(decoded.width, decoded.height, preset.maxEdge);
    const canvas = document.createElement('canvas');
    canvas.width = dims.width;
    canvas.height = dims.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');
    ctx.drawImage(decoded.source, 0, 0, dims.width, dims.height);

    const blob = await canvasToBlob(canvas, 'webp', preset.quality);
    const savedPercent =
      file.size > 0 ? Number((((file.size - blob.size) / file.size) * 100).toFixed(1)) : 0;

    return {
      blob,
      width: dims.width,
      height: dims.height,
      originalBytes: file.size,
      outputBytes: blob.size,
      savedPercent,
    };
  } finally {
    decoded.dispose();
  }
}
