import { describe, expect, it } from 'vitest';
import { IMAGE_PIXELATE_MANIFEST } from './image-pixelate.definition';
import { applyPixelate } from './image-pixelate.processor';

describe('Feature: image-pixelate (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(IMAGE_PIXELATE_MANIFEST.id).toBe('image-pixelate');
    const px = new Uint8ClampedArray([0, 0, 0, 255, 200, 200, 200, 255, 200, 200, 200, 255, 0, 0, 0, 255]);
    const out = applyPixelate(px, 2, 2, 2);
    expect(out[0]).toBe(100);
    expect(out[4]).toBe(100);
  });
});
