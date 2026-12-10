import { describe, expect, it } from 'vitest';
import { BLUR_IMAGE_MANIFEST } from './blur-image.definition';
import { applyBlurImage } from './blur-image.processor';

describe('Feature: blur-image (Decoupled Vertical Slice)', () => {
  it('declares its own manifest', () => {
    expect(BLUR_IMAGE_MANIFEST.id).toBe('blur-image');
  });

  it('blurs high-contrast pixels and responds to radius parameter', () => {
    // 3x3 image with a single bright white center pixel on black background
    const src = new Uint8ClampedArray(9 * 4);
    for (let i = 0; i < 9; i++) src[i * 4 + 3] = 255;
    src[4 * 4] = 255; src[4 * 4 + 1] = 255; src[4 * 4 + 2] = 255;

    const noBlur = applyBlurImage(src, 3, 3, { radius: 0 });
    expect(noBlur[4 * 4]).toBe(255);
    expect(noBlur[0]).toBe(0);

    const blurred = applyBlurImage(src, 3, 3, { radius: 1, passes: 1 });
    // Center energy must spread to neighbors and drop from 255
    expect(blurred[4 * 4]).toBeLessThan(255);
    expect(blurred[4 * 4]).toBeGreaterThan(0);
    expect(blurred[0]).toBeGreaterThan(0);
  });
});
