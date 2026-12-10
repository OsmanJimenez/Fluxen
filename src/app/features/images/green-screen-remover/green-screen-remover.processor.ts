export function removeGreenScreen(src: Uint8ClampedArray, _w: number, _h: number, tolerance: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const tol = Math.max(5, Math.min(180, tolerance));
  for (let i = 0; i < out.length; i += 4) {
    const r = out[i], g = out[i + 1], b = out[i + 2];
    if (g > 70 && g - Math.max(r, b) >= tol) out[i + 3] = 0;
  }
  return out;
}
