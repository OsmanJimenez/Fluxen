import { canvasToBlob } from '../../../infrastructure/images/canvas-io';

export interface SvgIntrinsicSize {
  readonly width: number;
  readonly height: number;
}

export const DEFAULT_RASTER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <rect x="16" y="16" width="224" height="224" rx="48" fill="#2563eb"/>
  <circle cx="128" cy="128" r="56" fill="#38bdf8" fill-opacity="0.35"/>
  <path d="M96 130 L120 154 L164 104" fill="none" stroke="#ffffff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export function parseSvgIntrinsicSize(svgMarkup: string): SvgIntrinsicSize {
  const trimmed = svgMarkup.trim();
  if (!trimmed || !/<svg[\s>]/i.test(trimmed)) {
    throw new Error('Introduce un archivo o código SVG válido.');
  }
  const openTag = trimmed.match(/<svg\b[^>]*>/i)?.[0] ?? '';

  const readNumAttr = (name: string): number | null => {
    const m = openTag.match(new RegExp(`\\b${name}\\s*=\\s*["']\\s*([0-9.]+)(?:px)?\\s*["']`, 'i'));
    if (!m) return null;
    const n = Number(m[1]);
    return Number.isFinite(n) && n > 0 ? n : null;
  };

  const wAttr = readNumAttr('width');
  const hAttr = readNumAttr('height');
  if (wAttr && hAttr) {
    return { width: Math.round(wAttr), height: Math.round(hAttr) };
  }

  const vbMatch = openTag.match(/\bviewBox\s*=\s*["']([^"']+)["']/i);
  if (vbMatch) {
    const parts = vbMatch[1].trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      return { width: Math.round(parts[2]), height: Math.round(parts[3]) };
    }
  }

  return { width: 512, height: 512 };
}

export function ensureSvgXmlns(svgMarkup: string): string {
  const openTag = svgMarkup.match(/<svg\b[^>]*>/i)?.[0] ?? '';
  if (/\bxmlns\s*=/i.test(openTag)) return svgMarkup;
  return svgMarkup.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
}

export async function rasterizeSvgToPng(
  svgMarkup: string,
  targetWidth: number,
  targetHeight: number,
  background: string | null,
): Promise<Blob> {
  const w = Math.max(1, Math.min(8192, Math.round(targetWidth)));
  const h = Math.max(1, Math.min(8192, Math.round(targetHeight)));
  const normalized = ensureSvgXmlns(svgMarkup.trim());
  const svgBlob = new Blob([normalized], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('El navegador no pudo renderizar el SVG.'));
      el.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    if (background) {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
    ctx.drawImage(img, 0, 0, w, h);
    return await canvasToBlob(canvas, 'png');
  } finally {
    URL.revokeObjectURL(url);
  }
}
