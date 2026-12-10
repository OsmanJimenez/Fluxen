import { decodeImageFile } from '../../../infrastructure/images/canvas-io';

export interface ExtractedColor {
  readonly hex: string;
  readonly rgb: string;
  readonly r: number;
  readonly g: number;
  readonly b: number;
  readonly percentage: number;
  readonly textColor: '#ffffff' | '#0f172a';
}

function rgbToHex(r: number, g: number, b: number): string {
  const h = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}

function colorDistance(a: { r: number; g: number; b: number }, b: { r: number; g: number; b: number }): number {
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

/**
 * Pure pixel-level dominant color extractor using 4-bit spatial bucketing + centroid averaging.
 */
export function extractDominantColorsFromRgba(
  rgba: Uint8ClampedArray,
  maxColors = 6,
): ExtractedColor[] {
  const buckets = new Map<number, { r: number; g: number; b: number; count: number }>();
  let totalOpaque = 0;

  for (let i = 0; i < rgba.length; i += 4) {
    const a = rgba[i + 3];
    if (a < 128) continue;
    const r = rgba[i];
    const g = rgba[i + 1];
    const b = rgba[i + 2];
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    const entry = buckets.get(key);
    if (entry) {
      entry.r += r;
      entry.g += g;
      entry.b += b;
      entry.count++;
    } else {
      buckets.set(key, { r, g, b, count: 1 });
    }
    totalOpaque++;
  }

  if (totalOpaque === 0) return [];

  const sorted = Array.from(buckets.values())
    .map((b) => ({
      r: Math.round(b.r / b.count),
      g: Math.round(b.g / b.count),
      b: Math.round(b.b / b.count),
      count: b.count,
    }))
    .sort((a, b) => b.count - a.count);

  const selected: typeof sorted = [];
  const target = Math.max(1, Math.min(12, Math.round(maxColors)));
  for (const cand of sorted) {
    if (selected.length >= target) break;
    if (selected.every((existing) => colorDistance(existing, cand) >= 34)) {
      selected.push(cand);
    }
  }

  return selected.map((c) => {
    const luma = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
    return {
      hex: rgbToHex(c.r, c.g, c.b),
      rgb: `rgb(${c.r}, ${c.g}, ${c.b})`,
      r: c.r,
      g: c.g,
      b: c.b,
      percentage: Number(((c.count / totalOpaque) * 100).toFixed(1)),
      textColor: luma < 140 ? '#ffffff' : '#0f172a',
    };
  });
}

export async function extractColorsFromImageFile(
  file: File,
  maxColors = 6,
): Promise<ExtractedColor[]> {
  const decoded = await decodeImageFile(file);
  try {
    const sampleSize = 120;
    const scale = Math.min(1, sampleSize / Math.max(decoded.width, decoded.height));
    const w = Math.max(1, Math.round(decoded.width * scale));
    const h = Math.max(1, Math.round(decoded.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');
    ctx.drawImage(decoded.source, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    return extractDominantColorsFromRgba(data, maxColors);
  } finally {
    decoded.dispose();
  }
}
