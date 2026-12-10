import { decodeImageFile } from '../../../infrastructure/images/canvas-io';

export interface PaletteColorToken {
  readonly role: string;
  readonly hex: string;
  readonly textColor: '#ffffff' | '#0f172a';
}

const ROLE_NAMES = ['primary', 'secondary', 'accent', 'surface', 'muted', 'contrast', 'extra-1', 'extra-2'];

function toHex(r: number, g: number, b: number): string {
  const f = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${f(r)}${f(g)}${f(b)}`;
}

export function extractPaletteFromRgba(
  rgba: Uint8ClampedArray,
  count = 6,
): PaletteColorToken[] {
  const map = new Map<number, { r: number; g: number; b: number; n: number }>();
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] < 128) continue;
    const key = ((rgba[i] >> 4) << 8) | ((rgba[i + 1] >> 4) << 4) | (rgba[i + 2] >> 4);
    const cur = map.get(key);
    if (cur) {
      cur.r += rgba[i];
      cur.g += rgba[i + 1];
      cur.b += rgba[i + 2];
      cur.n++;
    } else {
      map.set(key, { r: rgba[i], g: rgba[i + 1], b: rgba[i + 2], n: 1 });
    }
  }

  const ranked = Array.from(map.values())
    .map((v) => ({ r: Math.round(v.r / v.n), g: Math.round(v.g / v.n), b: Math.round(v.b / v.n), n: v.n }))
    .sort((a, b) => b.n - a.n);

  const picked: typeof ranked = [];
  const limit = Math.max(2, Math.min(8, Math.round(count)));
  for (const c of ranked) {
    if (picked.length >= limit) break;
    const farEnough = picked.every(
      (p) => Math.hypot(p.r - c.r, p.g - c.g, p.b - c.b) >= 38,
    );
    if (farEnough) picked.push(c);
  }

  return picked.map((c, idx) => {
    const luma = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
    return {
      role: ROLE_NAMES[idx] ?? `tone-${idx + 1}`,
      hex: toHex(c.r, c.g, c.b),
      textColor: luma < 140 ? '#ffffff' : '#0f172a',
    };
  });
}

export function formatImagePalette(
  tokens: readonly PaletteColorToken[],
  format: 'css' | 'tailwind' | 'json',
): string {
  if (format === 'json') {
    const obj: Record<string, string> = {};
    for (const t of tokens) obj[t.role] = t.hex;
    return JSON.stringify(obj, null, 2);
  }
  if (format === 'tailwind') {
    const lines = tokens.map((t) => `      '${t.role}': '${t.hex}',`);
    return `// tailwind.config.js\ntheme: {\n  extend: {\n    colors: {\n${lines.join('\n')}\n    }\n  }\n}`;
  }
  const lines = tokens.map((t) => `  --img-${t.role}: ${t.hex};`);
  return `:root {\n${lines.join('\n')}\n}`;
}

export async function extractPaletteFromImageFile(
  file: File,
  count = 6,
): Promise<PaletteColorToken[]> {
  const decoded = await decodeImageFile(file);
  try {
    const scale = Math.min(1, 100 / Math.max(decoded.width, decoded.height));
    const w = Math.max(1, Math.round(decoded.width * scale));
    const h = Math.max(1, Math.round(decoded.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');
    ctx.drawImage(decoded.source, 0, 0, w, h);
    return extractPaletteFromRgba(ctx.getImageData(0, 0, w, h).data, count);
  } finally {
    decoded.dispose();
  }
}
