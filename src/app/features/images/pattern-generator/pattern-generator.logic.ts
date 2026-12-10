import { canvasToBlob } from '../../../infrastructure/images/canvas-io';

export type PatternKind = 'dots' | 'grid' | 'stripes' | 'checker' | 'waves' | 'diamonds';

export interface PatternConfig {
  readonly kind: PatternKind;
  readonly tileSizePx: number;
  readonly fgColor: string;
  readonly bgColor: string;
  readonly strokeWidth: number;
}

export function buildPatternSvg(config: PatternConfig, width = 800, height = 500): string {
  const s = Math.max(12, Math.min(120, Math.round(config.tileSizePx)));
  const sw = Math.max(1, Math.min(16, Math.round(config.strokeWidth)));
  let inner = '';

  switch (config.kind) {
    case 'dots':
      inner = `<circle cx="${s / 2}" cy="${s / 2}" r="${Math.max(2, sw * 1.2)}" fill="${config.fgColor}"/>`;
      break;
    case 'grid':
      inner = `<path d="M ${s} 0 L 0 0 0 ${s}" fill="none" stroke="${config.fgColor}" stroke-width="${sw}"/>`;
      break;
    case 'stripes':
      inner = `<path d="M 0 ${s} L ${s} 0 M ${-s / 2} ${s / 2} L ${s / 2} ${-s / 2} M ${s / 2} ${s * 1.5} L ${s * 1.5} ${s / 2}" stroke="${config.fgColor}" stroke-width="${sw}"/>`;
      break;
    case 'checker':
      inner = `<rect width="${s / 2}" height="${s / 2}" fill="${config.fgColor}"/><rect x="${s / 2}" y="${s / 2}" width="${s / 2}" height="${s / 2}" fill="${config.fgColor}"/>`;
      break;
    case 'waves':
      inner = `<path d="M 0 ${s / 2} Q ${s / 4} 0 ${s / 2} ${s / 2} T ${s} ${s / 2}" fill="none" stroke="${config.fgColor}" stroke-width="${sw}"/>`;
      break;
    case 'diamonds':
      inner = `<path d="M ${s / 2} 2 L ${s - 2} ${s / 2} L ${s / 2} ${s - 2} L 2 ${s / 2} Z" fill="none" stroke="${config.fgColor}" stroke-width="${sw}"/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><pattern id="p" width="${s}" height="${s}" patternUnits="userSpaceOnUse">${inner}</pattern></defs><rect width="100%" height="100%" fill="${config.bgColor}"/><rect width="100%" height="100%" fill="url(#p)"/></svg>`;
}

export async function renderPatternPng(config: PatternConfig, width = 1280, height = 720): Promise<Blob> {
  const svg = buildPatternSvg(config, width, height);
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('No se pudo renderizar el patrón.'));
      el.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0, width, height);
    return await canvasToBlob(canvas, 'png');
  } finally {
    URL.revokeObjectURL(url);
  }
}
