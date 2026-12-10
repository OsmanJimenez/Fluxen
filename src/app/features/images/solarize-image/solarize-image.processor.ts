export interface SolarizeOptions { readonly threshold: number; }
export function applySolarize(src: Uint8ClampedArray, _w: number, _h: number, opts: SolarizeOptions): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const th = Math.max(0, Math.min(255, opts.threshold));
  for (let i = 0; i < out.length; i += 4) {
    if (out[i] > th) out[i] = 255 - out[i];
    if (out[i + 1] > th) out[i + 1] = 255 - out[i + 1];
    if (out[i + 2] > th) out[i + 2] = 255 - out[i + 2];
  }
  return out;
}
