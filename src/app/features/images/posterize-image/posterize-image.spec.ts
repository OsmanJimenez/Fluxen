import { describe, expect, it } from 'vitest';
import { POSTERIZE_IMAGE_MANIFEST } from './posterize-image.definition';
import { applyPosterize } from './posterize-image.processor';

describe('Feature: posterize-image (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(POSTERIZE_IMAGE_MANIFEST.id).toBe('posterize-image');
    const px = new Uint8ClampedArray([100, 200, 10, 255]);
    const res = applyPosterize(px, 1, 1, { levels: 2 });
    expect([res[0], res[1], res[2]]).toEqual([0, 255, 0]);
  });
});
