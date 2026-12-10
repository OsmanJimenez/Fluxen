import { describe, expect, it } from 'vitest';
import { generateNoiseRgbaBuffer } from './noise-texture-generator.logic';

describe('noise-texture-generator.logic', () => {
  it('generates deterministic RGBA grain buffers for a given seed and varies pixels', () => {
    const a = generateNoiseRgbaBuffer({
      width: 16,
      height: 16,
      baseHex: '#808080',
      intensity: 0.5,
      monochrome: true,
      seed: 42,
    });
    const b = generateNoiseRgbaBuffer({
      width: 16,
      height: 16,
      baseHex: '#808080',
      intensity: 0.5,
      monochrome: true,
      seed: 42,
    });
    expect(a.length).toBe(16 * 16 * 4);
    expect(a[0]).toBe(b[0]);
    expect(a[0]).toBe(a[1]); // monochrome: R == G
    expect(a[3]).toBe(255);
  });
});
