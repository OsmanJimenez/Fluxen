import { describe, expect, it } from 'vitest';
import { buildDimensionsReport } from './image-dimensions.logic';

describe('image-dimensions.logic', () => {
  it('computes exact GCD ratio, megapixels, orientation, and print sizes', () => {
    const rep = buildDimensionsReport('photo.jpg', 'image/jpeg', 240000, 1920, 1080);
    expect(rep.ratioLabel).toBe('16:9');
    expect(rep.megapixels).toBe(2.07);
    expect(rep.orientation).toBe('Horizontal (Landscape)');
    expect(rep.print300DpiCm).toBe('16.3 × 9.1 cm');
  });

  it('rejects non-positive dimensions', () => {
    expect(() => buildDimensionsReport('bad.png', 'image/png', 0, 0, 100)).toThrow();
  });
});
