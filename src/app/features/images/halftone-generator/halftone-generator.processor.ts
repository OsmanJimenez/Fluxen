export function applyHalftone(src: Uint8ClampedArray, w: number, h: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(src);
  const bayer = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const lum = 0.2126 * out[i] + 0.7152 * out[i + 1] + 0.0722 * out[i + 2];
      const th = ((bayer[y % 4][x % 4] + 0.5) / 16) * 255;
      const v = lum >= th ? 255 : 0;
      out[i] = out[i + 1] = out[i + 2] = v;
    }
  }
  return out;
}
