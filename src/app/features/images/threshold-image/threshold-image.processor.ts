export interface ThresholdOptions { readonly threshold: number; }
export function applyThreshold(src: Uint8ClampedArray, _w: number, _h: number, opts: ThresholdOptions): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const th = Math.max(0, Math.min(255, opts.threshold));
  for (let i = 0; i < out.length; i += 4) {
    const lum = 0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2];
    const v = lum >= th ? 255 : 0;
    out[i] = out[i + 1] = out[i + 2] = v;
  }
  return out;
}
