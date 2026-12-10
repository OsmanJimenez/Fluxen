import { canvasToBlob } from '../../../infrastructure/images/canvas-io';
import { encodeMultiSizeIco, IcoPngFrame } from '../../../infrastructure/images/ico-encoder';

export type FaviconShape = 'rounded' | 'circle' | 'square';

export interface TextFaviconConfig {
  readonly glyph: string;
  readonly bgColor: string;
  readonly textColor: string;
  readonly shape: FaviconShape;
  readonly fontSizePct: number;
}

export function buildTextFaviconSvg(config: TextFaviconConfig): string {
  const glyph = (config.glyph.trim() || 'F')
    .slice(0, 4)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const rx = config.shape === 'circle' ? 50 : config.shape === 'rounded' ? 22 : 0;
  const fs = Math.max(24, Math.min(84, Math.round(config.fontSizePct)));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512"><rect width="100" height="100" rx="${rx}" fill="${config.bgColor}"/><text x="50" y="53" dominant-baseline="central" text-anchor="middle" fill="${config.textColor}" font-family="system-ui, -apple-system, 'Segoe UI Emoji', sans-serif" font-weight="800" font-size="${fs}">${glyph}</text></svg>`;
}

export async function renderTextFaviconPng(config: TextFaviconConfig, size = 512): Promise<Blob> {
  const svg = buildTextFaviconSvg(config);
  const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Error al renderizar el favicon.'));
      el.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0, size, size);
    return await canvasToBlob(canvas, 'png');
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function renderTextFaviconIco(config: TextFaviconConfig): Promise<Blob> {
  const frames: IcoPngFrame[] = [];
  for (const size of [16, 32, 48]) {
    const pngBlob = await renderTextFaviconPng(config, size);
    frames.push({ size, pngBytes: new Uint8Array(await pngBlob.arrayBuffer()) });
  }
  const icoBytes = encodeMultiSizeIco(frames);
  return new Blob([icoBytes as BlobPart], { type: 'image/x-icon' });
}
