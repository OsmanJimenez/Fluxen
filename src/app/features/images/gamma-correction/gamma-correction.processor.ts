export interface GammaOptions { readonly gamma: number; }
export function applyGamma(src: Uint8ClampedArray, _w: number, _h: number, opts: GammaOptions): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const g = Math.max(0.2, Math.min(4, opts.gamma));
  const inv = 1 / g;
  for (let i = 0; i < out.length; i += 4) {
    out[i] = Math.round(255 * Math.pow(out[i] / 255, inv));
    out[i + 1] = Math.round(255 * Math.pow(out[i + 1] / 255, inv));
    out[i + 2] = Math.round(255 * Math.pow(out[i + 2] / 255, inv));
  }
  return out;
}
