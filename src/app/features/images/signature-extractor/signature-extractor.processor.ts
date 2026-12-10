export function extractSignatureInk(src: Uint8ClampedArray, _w: number, _h: number, threshold: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const th = Math.max(30, Math.min(245, threshold));
  for (let i = 0; i < out.length; i += 4) {
    const lum = 0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2];
    if (lum >= th) {
      out[i + 3] = 0;
    } else {
      out[i] = 15; out[i + 1] = 23; out[i + 2] = 42; out[i + 3] = 255;
    }
  }
  return out;
}
