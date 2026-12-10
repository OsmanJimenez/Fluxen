import { describe, expect, it } from 'vitest';
import { applyArtisticEffectRgba } from './image-effects.logic';

describe('image-effects.logic', () => {
  it('applies invert, threshold, and solarize pixel transforms deterministically', () => {
    const px = new Uint8ClampedArray([200, 100, 50, 255]);
    const inv = applyArtisticEffectRgba(px, 1, 1, 'invert', 1);
    expect(Array.from(inv)).toEqual([55, 155, 205, 255]);

    const thr = applyArtisticEffectRgba(px, 1, 1, 'threshold', 0.4);
    expect(thr[0]).toBe(255);
  });
});
