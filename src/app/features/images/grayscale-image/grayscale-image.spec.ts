import { describe, expect, it } from 'vitest';
import { GRAYSCALE_IMAGE_MANIFEST } from './grayscale-image.definition';
import { applyGrayscale } from './grayscale-image.processor';

describe('Feature: grayscale-image (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(GRAYSCALE_IMAGE_MANIFEST.id).toBe('grayscale-image');
    const px = new Uint8ClampedArray([255, 0, 0, 255]);
    const res = applyGrayscale(px, 1, 1, { intensity: 100 });
    expect([res[0], res[1], res[2]]).toEqual([54, 54, 54]);
    const half = applyGrayscale(px, 1, 1, { intensity: 0 });
    expect([half[0], half[1], half[2]]).toEqual([255, 0, 0]);
  });
});
