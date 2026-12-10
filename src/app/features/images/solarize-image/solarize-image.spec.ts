import { describe, expect, it } from 'vitest';
import { SOLARIZE_IMAGE_MANIFEST } from './solarize-image.definition';
import { applySolarize } from './solarize-image.processor';

describe('Feature: solarize-image (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(SOLARIZE_IMAGE_MANIFEST.id).toBe('solarize-image');
    const px = new Uint8ClampedArray([200, 100, 250, 255]);
    const res = applySolarize(px, 1, 1, { threshold: 128 });
    expect([res[0], res[1], res[2]]).toEqual([55, 100, 5]);
  });
});
