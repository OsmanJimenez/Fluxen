import { CanvasOutputFormat, canvasToBlob } from '../../../infrastructure/images/canvas-io';

export interface PlaceholderConfig {
  readonly width: number;
  readonly height: number;
  readonly bgColor: string;
  readonly textColor: string;
  readonly label: string;
  readonly format: CanvasOutputFormat | 'svg';
}

export function buildPlaceholderSvg(config: PlaceholderConfig): string {
  const w = Math.max(16, Math.min(4096, Math.round(config.width)));
  const h = Math.max(16, Math.min(4096, Math.round(config.height)));
  const text = (config.label.trim() || `${w} × ${h}`)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const fontSize = Math.max(12, Math.min(96, Math.round(Math.min(w, h) * 0.14)));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="${config.bgColor}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${config.textColor}" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="${fontSize}">${text}</text></svg>`;
}

export async function generatePlaceholderBlob(config: PlaceholderConfig): Promise<Blob> {
  if (config.format === 'svg') {
    return new Blob([buildPlaceholderSvg(config)], { type: 'image/svg+xml;charset=utf-8' });
  }
  const w = Math.max(16, Math.min(4096, Math.round(config.width)));
  const h = Math.max(16, Math.min(4096, Math.round(config.height)));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Contexto 2D no disponible.');

  ctx.fillStyle = config.bgColor;
  ctx.fillRect(0, 0, w, h);

  const label = config.label.trim() || `${w} × ${h}`;
  const fontSize = Math.max(12, Math.min(96, Math.round(Math.min(w, h) * 0.14)));
  ctx.fillStyle = config.textColor;
  ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, w / 2, h / 2, w * 0.9);

  return canvasToBlob(canvas, config.format, 0.92);
}
