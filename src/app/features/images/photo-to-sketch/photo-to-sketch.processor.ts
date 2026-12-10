export function applyPhotoToSketch(src: Uint8ClampedArray, w: number, h: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src.length);
  const kernel = [-1, -1, -1, -1, 8, -1, -1, -1, -1];
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let ky = -1; ky <= 1; ky++) {
        const sy = Math.min(h - 1, Math.max(0, y + ky));
        for (let kx = -1; kx <= 1; kx++) {
          const sx = Math.min(w - 1, Math.max(0, x + kx));
          const i = (sy * w + sx) * 4;
          const lum = 0.2126 * src[i] + 0.7152 * src[i + 1] + 0.0722 * src[i + 2];
          sum += lum * kernel[(ky + 1) * 3 + (kx + 1)];
        }
      }
      const sketch = clamp(255 - Math.abs(sum));
      const o = (y * w + x) * 4;
      out[o] = out[o + 1] = out[o + 2] = sketch; out[o + 3] = src[o + 3];
    }
  }
  return out;
}
