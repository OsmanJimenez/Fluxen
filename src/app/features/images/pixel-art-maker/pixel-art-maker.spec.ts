import { describe, expect, it } from 'vitest';
import { PIXEL_ART_MAKER_MANIFEST } from './pixel-art-maker.definition';
import { applyPixelArt } from './pixel-art-maker.processor';

describe('Feature: pixel-art-maker (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(PIXEL_ART_MAKER_MANIFEST.id).toBe('pixel-art-maker');
    const px = new Uint8ClampedArray([10, 240, 130, 255, 10, 240, 130, 255, 10, 240, 130, 255, 10, 240, 130, 255]);
    const out = applyPixelArt(px, 2, 2, 2, 2);
    expect([out[0], out[1], out[2]]).toEqual([0, 255, 255]);
  });
});
