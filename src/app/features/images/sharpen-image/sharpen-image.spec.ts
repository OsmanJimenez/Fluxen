import { describe, expect, it } from 'vitest';
import { SHARPEN_IMAGE_MANIFEST } from './sharpen-image.definition';
import { applySharpen } from './sharpen-image.processor';

describe('Feature: sharpen-image (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(SHARPEN_IMAGE_MANIFEST.id).toBe('sharpen-image');
    const src = new Uint8ClampedArray(9 * 4).fill(50);
    src[4 * 4] = 150; src[4 * 4 + 1] = 150; src[4 * 4 + 2] = 150;
    const out = applySharpen(src, 3, 3, 1);
    expect(out[4 * 4]).toBeGreaterThan(150);
  });
});
