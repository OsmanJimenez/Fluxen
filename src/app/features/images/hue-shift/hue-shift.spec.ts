import { describe, expect, it } from 'vitest';
import { HUE_SHIFT_MANIFEST } from './hue-shift.definition';
import { applyHueShift } from './hue-shift.processor';

describe('Feature: hue-shift (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(HUE_SHIFT_MANIFEST.id).toBe('hue-shift');
    const px = new Uint8ClampedArray([255, 0, 0, 255]);
    const shifted = applyHueShift(px, 1, 1, { degrees: 120 });
    expect(shifted[1]).toBeGreaterThan(shifted[0]);
  });
});
