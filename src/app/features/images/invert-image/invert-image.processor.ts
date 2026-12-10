export interface InvertOptions { readonly intensity: number; }
export function applyInvert(src: Uint8ClampedArray, _w: number, _h: number, opts: InvertOptions): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const t = Math.max(0, Math.min(1, opts.intensity / 100));
  for (let i = 0; i < out.length; i += 4) {
    out[i] = Math.round(out[i] * (1 - t) + (255 - out[i]) * t);
    out[i + 1] = Math.round(out[i + 1] * (1 - t) + (255 - out[i + 1]) * t);
    out[i + 2] = Math.round(out[i + 2] * (1 - t) + (255 - out[i + 2]) * t);
  }
  return out;
}
