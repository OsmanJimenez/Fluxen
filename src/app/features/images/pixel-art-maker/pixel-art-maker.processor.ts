export function applyPixelArt(src: Uint8ClampedArray, w: number, h: number, pixelSize: number, levels: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const b = Math.max(2, Math.min(48, Math.round(pixelSize)));
  const lv = Math.max(2, Math.min(16, Math.round(levels)));
  const step = 255 / (lv - 1);
  const quant = (v: number) => Math.round(Math.round(v / step) * step);
  for (let by = 0; by < h; by += b) {
    for (let bx = 0; bx < w; bx += b) {
      let r = 0, g = 0, bl = 0, cnt = 0;
      for (let y = by; y < Math.min(h, by + b); y++) {
        for (let x = bx; x < Math.min(w, bx + b); x++) {
          const i = (y * w + x) * 4;
          r += out[i]; g += out[i + 1]; bl += out[i + 2]; cnt++;
        }
      }
      const qr = quant(r / cnt), qg = quant(g / cnt), qb = quant(bl / cnt);
      for (let y = by; y < Math.min(h, by + b); y++) {
        for (let x = bx; x < Math.min(w, bx + b); x++) {
          const i = (y * w + x) * 4;
          out[i] = qr; out[i + 1] = qg; out[i + 2] = qb;
        }
      }
    }
  }
  return out;
}
