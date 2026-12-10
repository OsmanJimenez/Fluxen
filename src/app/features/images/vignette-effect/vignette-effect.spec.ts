import { describe, expect, it } from 'vitest';
import { VIGNETTE_EFFECT_MANIFEST } from './vignette-effect.definition';
import { applyVignette } from './vignette-effect.processor';

describe('Feature: vignette-effect (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(VIGNETTE_EFFECT_MANIFEST.id).toBe('vignette-effect');
    const white = new Uint8ClampedArray(25 * 4).fill(255);
    const out = applyVignette(white, 5, 5, 80);
    expect(out[0]).toBeLessThan(out[12 * 4]);
  });
});
