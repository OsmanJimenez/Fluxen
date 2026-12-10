export interface PosterizeOptions { readonly levels: number; }
export function applyPosterize(src: Uint8ClampedArray, _w: number, _h: number, opts: PosterizeOptions): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const levels = Math.max(2, Math.min(16, Math.round(opts.levels)));
  const step = 255 / (levels - 1);
  for (let i = 0; i < out.length; i += 4) {
    out[i] = Math.round(Math.round(out[i] / step) * step);
    out[i + 1] = Math.round(Math.round(out[i + 1] / step) * step);
    out[i + 2] = Math.round(Math.round(out[i + 2] / step) * step);
  }
  return out;
}
