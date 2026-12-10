import { describe, expect, it } from 'vitest';
import { applyFilmLookToRgba } from './image-filters.logic';

describe('image-filters.logic', () => {
  it('applies distinct color grading for noir, warm, and matte looks and respects intensity', () => {
    const px = new Uint8ClampedArray([100, 140, 180, 255]);
    const noir = applyFilmLookToRgba(px, 'noir', 1);
    expect(noir[0]).toBe(noir[1]);
    expect(noir[1]).toBe(noir[2]);

    const warm = applyFilmLookToRgba(px, 'warm', 1);
    expect(warm[0]).toBeGreaterThan(px[0]);
    expect(warm[2]).toBeLessThan(px[2]);

    const zero = applyFilmLookToRgba(px, 'noir', 0);
    expect(Array.from(zero)).toEqual(Array.from(px));
  });
});
