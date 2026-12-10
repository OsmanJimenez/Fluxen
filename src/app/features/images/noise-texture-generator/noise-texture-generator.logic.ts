import { canvasToBlob } from '../../../infrastructure/images/canvas-io';

export interface NoiseTextureConfig {
  readonly width: number;
  readonly height: number;
  readonly baseHex: string;
  readonly intensity: number;
  readonly monochrome: boolean;
  readonly seed: number;
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return [30, 41, 59];
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

export function generateNoiseRgbaBuffer(config: NoiseTextureConfig): Uint8ClampedArray {
  const w = Math.max(16, Math.min(2048, Math.round(config.width)));
  const h = Math.max(16, Math.min(2048, Math.round(config.height)));
  const [br, bg, bb] = parseHexRgb(config.baseHex);
  const amp = Math.max(0, Math.min(1, config.intensity)) * 128;
  const out = new Uint8ClampedArray(w * h * 4);

  let state = (Math.floor(config.seed) >>> 0) || 1;
  const nextRand = () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return (state / 0xffffffff) * 2 - 1;
  };

  for (let i = 0; i < out.length; i += 4) {
    if (config.monochrome) {
      const d = nextRand() * amp;
      out[i] = Math.max(0, Math.min(255, Math.round(br + d)));
      out[i + 1] = Math.max(0, Math.min(255, Math.round(bg + d)));
      out[i + 2] = Math.max(0, Math.min(255, Math.round(bb + d)));
    } else {
      out[i] = Math.max(0, Math.min(255, Math.round(br + nextRand() * amp)));
      out[i + 1] = Math.max(0, Math.min(255, Math.round(bg + nextRand() * amp)));
      out[i + 2] = Math.max(0, Math.min(255, Math.round(bb + nextRand() * amp)));
    }
    out[i + 3] = 255;
  }

  return out;
}

export async function renderNoiseTexturePng(config: NoiseTextureConfig): Promise<Blob> {
  const w = Math.max(16, Math.min(2048, Math.round(config.width)));
  const h = Math.max(16, Math.min(2048, Math.round(config.height)));
  const rgba = generateNoiseRgbaBuffer({ ...config, width: w, height: h });

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Contexto 2D no disponible.');
  const imgData = ctx.createImageData(w, h);
  imgData.data.set(rgba);
  ctx.putImageData(imgData, 0, 0);
  return canvasToBlob(canvas, 'png');
}
