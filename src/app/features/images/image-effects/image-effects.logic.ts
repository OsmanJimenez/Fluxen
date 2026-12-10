import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export type ArtisticEffectId =
  | 'duotone'
  | 'posterize'
  | 'threshold'
  | 'solarize'
  | 'invert'
  | 'sepia'
  | 'pixelate'
  | 'vignette';

export const ARTISTIC_EFFECTS: ReadonlyArray<{ id: ArtisticEffectId; label: string }> = [
  { id: 'duotone', label: 'Duotone' },
  { id: 'posterize', label: 'Posterize' },
  { id: 'threshold', label: 'Threshold B&W' },
  { id: 'solarize', label: 'Solarize' },
  { id: 'invert', label: 'Invertir' },
  { id: 'sepia', label: 'Sepia' },
  { id: 'pixelate', label: 'Pixelado' },
  { id: 'vignette', label: 'Viñeta' },
];

export function applyArtisticEffectRgba(
  src: Uint8ClampedArray,
  width: number,
  height: number,
  effect: ArtisticEffectId,
  strength = 0.75,
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src.length);
  const s = Math.max(0.1, Math.min(1, strength));

  if (effect === 'pixelate') {
    const block = Math.max(2, Math.round(s * 24));
    for (let y = 0; y < height; y += block) {
      for (let x = 0; x < width; x += block) {
        const idx = (y * width + x) * 4;
        const r = src[idx];
        const g = src[idx + 1];
        const b = src[idx + 2];
        const a = src[idx + 3];
        for (let dy = 0; dy < block && y + dy < height; dy++) {
          for (let dx = 0; dx < block && x + dx < width; dx++) {
            const o = ((y + dy) * width + (x + dx)) * 4;
            out[o] = r;
            out[o + 1] = g;
            out[o + 2] = b;
            out[o + 3] = a;
          }
        }
      }
    }
    return out;
  }

  const cx = width / 2;
  const cy = height / 2;
  const maxDist = Math.hypot(cx, cy) || 1;
  const levels = Math.max(2, Math.round(2 + (1 - s) * 8));
  const thresh = Math.round(s * 220);

  for (let i = 0; i < src.length; i += 4) {
    const r = src[i];
    const g = src[i + 1];
    const b = src[i + 2];
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    let nr = r;
    let ng = g;
    let nb = b;

    switch (effect) {
      case 'duotone': {
        const t = luma / 255;
        nr = Math.round(30 + t * (56 - 30));
        ng = Math.round(27 + t * (189 - 27));
        nb = Math.round(75 + t * (248 - 75));
        break;
      }
      case 'posterize': {
        const q = (v: number) => Math.round(Math.floor((v / 256) * levels) * (255 / (levels - 1)));
        nr = q(r);
        ng = q(g);
        nb = q(b);
        break;
      }
      case 'threshold': {
        const v = luma >= thresh ? 255 : 0;
        nr = ng = nb = v;
        break;
      }
      case 'solarize':
        nr = r > 128 ? 255 - r : r;
        ng = g > 128 ? 255 - g : g;
        nb = b > 128 ? 255 - b : b;
        break;
      case 'invert':
        nr = 255 - r;
        ng = 255 - g;
        nb = 255 - b;
        break;
      case 'sepia':
        nr = Math.min(255, Math.round(r * 0.393 + g * 0.769 + b * 0.189));
        ng = Math.min(255, Math.round(r * 0.349 + g * 0.686 + b * 0.168));
        nb = Math.min(255, Math.round(r * 0.272 + g * 0.534 + b * 0.131));
        break;
      case 'vignette': {
        const p = i / 4;
        const px = p % width;
        const py = Math.floor(p / width);
        const dist = Math.hypot(px - cx, py - cy) / maxDist;
        const factor = Math.max(0.15, 1 - Math.pow(dist, 2) * s);
        nr = Math.round(r * factor);
        ng = Math.round(g * factor);
        nb = Math.round(b * factor);
        break;
      }
    }

    out[i] = nr;
    out[i + 1] = ng;
    out[i + 2] = nb;
    out[i + 3] = src[i + 3];
  }
  return out;
}

export async function renderArtisticEffect(
  file: File,
  effect: ArtisticEffectId,
  strength: number,
  format: CanvasOutputFormat,
): Promise<Blob> {
  const decoded = await decodeImageFile(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = decoded.width;
    canvas.height = decoded.height;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(decoded.source, 0, 0);
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    imgData.data.set(applyArtisticEffectRgba(imgData.data, canvas.width, canvas.height, effect, strength));
    ctx.putImageData(imgData, 0, 0);
    return await canvasToBlob(canvas, format, 0.92);
  } finally {
    decoded.dispose();
  }
}
