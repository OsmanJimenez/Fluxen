import { describe, expect, it } from 'vitest';
import { INVERT_IMAGE_MANIFEST } from './invert-image.definition';
import { applyInvert } from './invert-image.processor';

describe('Feature: invert-image (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(INVERT_IMAGE_MANIFEST.id).toBe('invert-image');
    const px = new Uint8ClampedArray([200, 100, 50, 255]);
    const res = applyInvert(px, 1, 1, { intensity: 100 });
    expect([res[0], res[1], res[2], res[3]]).toEqual([55, 155, 205, 255]);
  });
});
