export interface BlurImageOptions {
  readonly radius: number;
  readonly passes?: number;
}

/**
 * Separable multi-pass box blur (approximates Gaussian blur in O(W*H) per pass).
 */
export function applyBlurImage(
  source: Uint8ClampedArray,
  width: number,
  height: number,
  options: BlurImageOptions
): Uint8ClampedArray {
  if (width < 1 || height < 1) throw new Error('Dimensiones de imagen inválidas.');
  const radius = Math.max(0, Math.min(25, Math.round(options.radius)));
  if (radius === 0) return new Uint8ClampedArray(source);

  const passes = Math.max(1, Math.min(3, Math.round(options.passes ?? 2)));
  let current = new Uint8ClampedArray(source);
  const temp = new Uint8ClampedArray(source.length);
  const next = new Uint8ClampedArray(source.length);

  for (let pass = 0; pass < passes; pass++) {
    // Horizontal pass
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        let r = 0, g = 0, b = 0, a = 0, count = 0;
        const x0 = Math.max(0, x - radius);
        const x1 = Math.min(width - 1, x + radius);
        for (let sx = x0; sx <= x1; sx++) {
          const i = (y * width + sx) * 4;
          r += current[i]; g += current[i + 1]; b += current[i + 2]; a += current[i + 3];
          count++;
        }
        const o = (y * width + x) * 4;
        temp[o] = Math.round(r / count);
        temp[o + 1] = Math.round(g / count);
        temp[o + 2] = Math.round(b / count);
        temp[o + 3] = Math.round(a / count);
      }
    }

    // Vertical pass
    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        let r = 0, g = 0, b = 0, a = 0, count = 0;
        const y0 = Math.max(0, y - radius);
        const y1 = Math.min(height - 1, y + radius);
        for (let sy = y0; sy <= y1; sy++) {
          const i = (sy * width + x) * 4;
          r += temp[i]; g += temp[i + 1]; b += temp[i + 2]; a += temp[i + 3];
          count++;
        }
        const o = (y * width + x) * 4;
        next[o] = Math.round(r / count);
        next[o + 1] = Math.round(g / count);
        next[o + 2] = Math.round(b / count);
        next[o + 3] = Math.round(a / count);
      }
    }

    current = new Uint8ClampedArray(next);
  }

  return current;
}
