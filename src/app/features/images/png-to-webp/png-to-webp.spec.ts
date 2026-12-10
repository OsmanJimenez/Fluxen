import { describe, expect, it } from 'vitest';
import { clampPngWebpQuality } from './png-to-webp.logic';

describe('png-to-webp.logic', () => {
  it('clamps WebP quality for PNG conversion to [0.1, 1.0]', () => {
    expect(clampPngWebpQuality(88)).toBe(0.88);
    expect(clampPngWebpQuality(-10)).toBe(0.1);
    expect(clampPngWebpQuality(110)).toBe(1);
  });
});
