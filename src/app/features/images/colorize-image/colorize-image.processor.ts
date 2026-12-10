export interface ColorizeOptions { readonly tintColor: string; readonly intensity: number; }
export function applyColorize(src: Uint8ClampedArray, _w: number, _h: number, opts: ColorizeOptions): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const n = parseInt(opts.tintColor.replace('#', '').padEnd(6, '0').slice(0, 6), 16);
  const tr = (n >> 16) & 255, tg = (n >> 8) & 255, tb = n & 255;
  const t = Math.max(0, Math.min(1, opts.intensity / 100));
  for (let i = 0; i < out.length; i += 4) {
    const lum = (0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2]) / 255;
    out[i] = Math.round(out[i] * (1 - t) + tr * lum * t);
    out[i + 1] = Math.round(out[i + 1] * (1 - t) + tg * lum * t);
    out[i + 2] = Math.round(out[i + 2] * (1 - t) + tb * lum * t);
  }
  return out;
}
