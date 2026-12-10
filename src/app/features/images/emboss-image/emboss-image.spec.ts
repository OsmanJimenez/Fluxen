import { describe, expect, it } from 'vitest';
import { EMBOSS_IMAGE_MANIFEST } from './emboss-image.definition';
import { applyEmboss } from './emboss-image.processor';

describe('Feature: emboss-image (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(EMBOSS_IMAGE_MANIFEST.id).toBe('emboss-image');
    const src = new Uint8ClampedArray(9 * 4);
    for (let i = 0; i < 9; i++) { src[i * 4] = i * 25; src[i * 4 + 3] = 255; }
    const out = applyEmboss(src, 3, 3);
    expect(out[4 * 4]).not.toBe(src[4 * 4]);
  });
});
