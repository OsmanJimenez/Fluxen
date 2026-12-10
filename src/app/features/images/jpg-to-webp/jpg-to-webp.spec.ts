import { describe, expect, it } from 'vitest';
import { clampWebpQuality } from './jpg-to-webp.logic';

describe('jpg-to-webp.logic', () => {
  it('clamps WebP quality percentage into [0.1, 1.0]', () => {
    expect(clampWebpQuality(82)).toBe(0.82);
    expect(clampWebpQuality(5)).toBe(0.1);
    expect(clampWebpQuality(120)).toBe(1);
  });
});
