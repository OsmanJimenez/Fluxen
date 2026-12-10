import { describe, expect, it } from 'vitest';
import { IMAGE_COLOR_BLINDNESS_MANIFEST } from './image-color-blindness.definition';
import { applyColorBlindness } from './image-color-blindness.processor';

describe('Feature: image-color-blindness (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(IMAGE_COLOR_BLINDNESS_MANIFEST.id).toBe('image-color-blindness');
    const px = new Uint8ClampedArray([255, 0, 0, 255]);
    const p = applyColorBlindness(px, 1, 1, 'protanopia');
    expect(p[0]).toBeLessThan(200);
    expect(p[1]).toBeGreaterThan(100);
  });
});
