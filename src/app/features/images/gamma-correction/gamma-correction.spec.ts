import { describe, expect, it } from 'vitest';
import { GAMMA_CORRECTION_MANIFEST } from './gamma-correction.definition';
import { applyGamma } from './gamma-correction.processor';

describe('Feature: gamma-correction (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(GAMMA_CORRECTION_MANIFEST.id).toBe('gamma-correction');
    const px = new Uint8ClampedArray([128, 128, 128, 255]);
    expect(applyGamma(px, 1, 1, { gamma: 2 })[0]).toBeGreaterThan(128);
    expect(applyGamma(px, 1, 1, { gamma: 0.5 })[0]).toBeLessThan(128);
  });
});
