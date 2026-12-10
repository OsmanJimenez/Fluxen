export interface GrayscaleOptions { readonly intensity: number; }
export function applyGrayscale(src: Uint8ClampedArray, _w: number, _h: number, opts: GrayscaleOptions): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const t = Math.max(0, Math.min(1, opts.intensity / 100));
  for (let i = 0; i < out.length; i += 4) {
    const lum = 0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2];
    out[i] = Math.round(out[i] * (1 - t) + lum * t);
    out[i + 1] = Math.round(out[i + 1] * (1 - t) + lum * t);
    out[i + 2] = Math.round(out[i + 2] * (1 - t) + lum * t);
  }
  return out;
}
