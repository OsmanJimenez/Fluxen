export interface HueShiftOptions { readonly degrees: number; }
export function applyHueShift(src: Uint8ClampedArray, _w: number, _h: number, opts: HueShiftOptions): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const rad = (((opts.degrees % 360) + 360) % 360) * (Math.PI / 180);
  const cos = Math.cos(rad), sin = Math.sin(rad);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  for (let i = 0; i < out.length; i += 4) {
    const r = out[i], g = out[i + 1], b = out[i + 2];
    out[i] = clamp(r * (0.213 + cos * 0.787 - sin * 0.213) + g * (0.715 - cos * 0.715 - sin * 0.715) + b * (0.072 - cos * 0.072 + sin * 0.928));
    out[i + 1] = clamp(r * (0.213 - cos * 0.213 + sin * 0.143) + g * (0.715 + cos * 0.285 + sin * 0.14) + b * (0.072 - cos * 0.072 - sin * 0.283));
    out[i + 2] = clamp(r * (0.213 - cos * 0.213 - sin * 0.787) + g * (0.715 - cos * 0.715 + sin * 0.715) + b * (0.072 + cos * 0.928 + sin * 0.072));
  }
  return out;
}
