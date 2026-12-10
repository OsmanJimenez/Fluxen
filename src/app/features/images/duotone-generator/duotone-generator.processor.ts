export interface DuotoneOptions { readonly darkColor: string; readonly lightColor: string; }
function hexRgb(hex: string): [number, number, number] {
  const c = hex.replace('#', '').padEnd(6, '0').slice(0, 6);
  const n = parseInt(c, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function applyDuotone(src: Uint8ClampedArray, _w: number, _h: number, opts: DuotoneOptions): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const [dr, dg, db] = hexRgb(opts.darkColor);
  const [lr, lg, lb] = hexRgb(opts.lightColor);
  for (let i = 0; i < out.length; i += 4) {
    const t = (0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2]) / 255;
    out[i] = Math.round(dr + (lr - dr) * t);
    out[i + 1] = Math.round(dg + (lg - dg) * t);
    out[i + 2] = Math.round(db + (lb - db) * t);
  }
  return out;
}
