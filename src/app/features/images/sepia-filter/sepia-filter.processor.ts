export interface SepiaOptions { readonly intensity: number; }
export function applySepia(src: Uint8ClampedArray, _w: number, _h: number, opts: SepiaOptions): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const t = Math.max(0, Math.min(1, opts.intensity / 100));
  for (let i = 0; i < out.length; i += 4) {
    const r = out[i], g = out[i + 1], b = out[i + 2];
    const sr = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189);
    const sg = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168);
    const sb = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131);
    out[i] = Math.round(r * (1 - t) + sr * t);
    out[i + 1] = Math.round(g * (1 - t) + sg * t);
    out[i + 2] = Math.round(b * (1 - t) + sb * t);
  }
  return out;
}
