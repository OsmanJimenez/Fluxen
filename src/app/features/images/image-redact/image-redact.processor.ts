export function applyImageRedaction(src: Uint8ClampedArray, w: number, h: number, blockSize: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const b = Math.max(8, Math.min(64, Math.round(blockSize)));
  for (let by = 0; by < h; by += b) {
    for (let bx = 0; bx < w; bx += b) {
      let r = 0, g = 0, bl = 0, cnt = 0;
      for (let y = by; y < Math.min(h, by + b); y++) {
        for (let x = bx; x < Math.min(w, bx + b); x++) {
          const i = (y * w + x) * 4; r += out[i]; g += out[i + 1]; bl += out[i + 2]; cnt++;
        }
      }
      const mr = Math.round(r / cnt), mg = Math.round(g / cnt), mb = Math.round(bl / cnt);
      for (let y = by; y < Math.min(h, by + b); y++) {
        for (let x = bx; x < Math.min(w, bx + b); x++) {
          const i = (y * w + x) * 4; out[i] = mr; out[i + 1] = mg; out[i + 2] = mb;
        }
      }
    }
  }
  return out;
}
