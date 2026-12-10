export function applyVignette(src: Uint8ClampedArray, w: number, h: number, intensity: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const strength = Math.max(0, Math.min(1, intensity / 100));
  const cx = w / 2, cy = h / 2, maxD = Math.hypot(cx, cy) || 1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const d = Math.hypot(x - cx, y - cy) / maxD;
      const factor = Math.max(0, 1 - strength * d * d);
      const i = (y * w + x) * 4;
      out[i] = Math.round(out[i] * factor);
      out[i + 1] = Math.round(out[i + 1] * factor);
      out[i + 2] = Math.round(out[i + 2] * factor);
    }
  }
  return out;
}
