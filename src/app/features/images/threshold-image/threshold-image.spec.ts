import { describe, expect, it } from 'vitest';
import { THRESHOLD_IMAGE_MANIFEST } from './threshold-image.definition';
import { applyThreshold } from './threshold-image.processor';

describe('Feature: threshold-image (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(THRESHOLD_IMAGE_MANIFEST.id).toBe('threshold-image');
    const px = new Uint8ClampedArray([50, 50, 50, 255, 220, 220, 220, 255]);
    const res = applyThreshold(px, 2, 1, { threshold: 128 });
    expect(res[0]).toBe(0);
    expect(res[4]).toBe(255);
  });
});
