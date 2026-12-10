export function removeSolidBackground(src: Uint8ClampedArray, _w: number, _h: number, tolerance: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  if (out.length < 4) return out;
  const tol = Math.max(1, Math.min(200, tolerance));
  const br = out[0], bg = out[1], bb = out[2];
  for (let i = 0; i < out.length; i += 4) {
    if (Math.hypot(out[i] - br, out[i + 1] - bg, out[i + 2] - bb) <= tol) out[i + 3] = 0;
  }
  return out;
}
