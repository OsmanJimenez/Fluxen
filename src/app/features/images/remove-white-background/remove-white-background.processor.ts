export function removeWhiteBackground(src: Uint8ClampedArray, _w: number, _h: number, tolerance: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const tol = Math.max(1, Math.min(200, tolerance));
  for (let i = 0; i < out.length; i += 4) {
    const dist = Math.hypot(255 - out[i], 255 - out[i + 1], 255 - out[i + 2]);
    if (dist <= tol) out[i + 3] = 0;
  }
  return out;
}
