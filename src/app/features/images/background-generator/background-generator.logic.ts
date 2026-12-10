import { CanvasOutputFormat, canvasToBlob } from '../../../infrastructure/images/canvas-io';

export type WallpaperStyle = 'aurora' | 'linear' | 'sunset-mesh' | 'geometric';

export interface WallpaperConfig {
  readonly style: WallpaperStyle;
  readonly width: number;
  readonly height: number;
  readonly colorA: string;
  readonly colorB: string;
  readonly colorC: string;
  readonly angleDeg: number;
  readonly grainOpacity: number;
  readonly format: CanvasOutputFormat;
}

export const WALLPAPER_PRESETS: ReadonlyArray<{ label: string; width: number; height: number }> = [
  { label: 'Desktop FHD (1920×1080)', width: 1920, height: 1080 },
  { label: 'QHD (2560×1440)', width: 2560, height: 1440 },
  { label: 'Mobile (1080×1920)', width: 1080, height: 1920 },
  { label: 'Social OG (1200×630)', width: 1200, height: 630 },
];

export function buildWallpaperPreviewCss(config: WallpaperConfig): string {
  if (config.style === 'linear') {
    return `linear-gradient(${config.angleDeg}deg, ${config.colorA}, ${config.colorB}, ${config.colorC})`;
  }
  if (config.style === 'geometric') {
    return `repeating-linear-gradient(${config.angleDeg}deg, ${config.colorA} 0 40px, ${config.colorB} 40px 80px)`;
  }
  if (config.style === 'sunset-mesh') {
    return `radial-gradient(circle at 20% 25%, ${config.colorA} 0%, transparent 55%), radial-gradient(circle at 80% 75%, ${config.colorB} 0%, transparent 55%), ${config.colorC}`;
  }
  return `radial-gradient(circle at 25% 20%, ${config.colorA} 0%, transparent 52%), radial-gradient(circle at 78% 30%, ${config.colorB} 0%, transparent 50%), linear-gradient(160deg, ${config.colorC}, #020617)`;
}

export async function renderWallpaperBlob(config: WallpaperConfig): Promise<Blob> {
  const w = Math.max(128, Math.min(3840, Math.round(config.width)));
  const h = Math.max(128, Math.min(3840, Math.round(config.height)));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Contexto 2D no disponible.');

  if (config.style === 'linear') {
    const rad = (config.angleDeg * Math.PI) / 180;
    const x1 = w / 2 - (Math.cos(rad) * w) / 2;
    const y1 = h / 2 - (Math.sin(rad) * h) / 2;
    const x2 = w / 2 + (Math.cos(rad) * w) / 2;
    const y2 = h / 2 + (Math.sin(rad) * h) / 2;
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    g.addColorStop(0, config.colorA);
    g.addColorStop(0.5, config.colorB);
    g.addColorStop(1, config.colorC);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  } else if (config.style === 'geometric') {
    ctx.fillStyle = config.colorC;
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate((config.angleDeg * Math.PI) / 180);
    const diag = Math.hypot(w, h);
    const step = Math.max(32, Math.round(Math.min(w, h) / 14));
    for (let x = -diag; x < diag; x += step * 2) {
      ctx.fillStyle = config.colorA;
      ctx.fillRect(x, -diag, step, diag * 2);
      ctx.fillStyle = config.colorB;
      ctx.fillRect(x + step, -diag, step, diag * 2);
    }
    ctx.restore();
  } else {
    ctx.fillStyle = config.colorC;
    ctx.fillRect(0, 0, w, h);
    const drawOrb = (px: number, py: number, color: string) => {
      const r = Math.hypot(w, h) * 0.45;
      const g = ctx.createRadialGradient(px * w, py * h, 0, px * w, py * h, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };
    drawOrb(0.22, 0.25, config.colorA);
    drawOrb(0.78, 0.72, config.colorB);
  }

  return canvasToBlob(canvas, config.format, 0.92);
}
