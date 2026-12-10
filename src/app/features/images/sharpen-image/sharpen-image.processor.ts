export function applySharpen(src: Uint8ClampedArray, w: number, h: number, strength: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src.length);
  const k = Math.max(0, Math.min(3, strength));
  const kernel = [0, -k, 0, -k, 1 + 4 * k, -k, 0, -k, 0];
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0;
      for (let ky = -1; ky <= 1; ky++) {
        const sy = Math.min(h - 1, Math.max(0, y + ky));
        for (let kx = -1; kx <= 1; kx++) {
          const sx = Math.min(w - 1, Math.max(0, x + kx));
          const wt = kernel[(ky + 1) * 3 + (kx + 1)];
          const i = (sy * w + sx) * 4;
          r += src[i] * wt; g += src[i + 1] * wt; b += src[i + 2] * wt;
        }
      }
      const o = (y * w + x) * 4;
      out[o] = clamp(r); out[o + 1] = clamp(g); out[o + 2] = clamp(b); out[o + 3] = src[o + 3];
    }
  }
  return out;
}
