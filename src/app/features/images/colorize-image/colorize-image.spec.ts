import { describe, expect, it } from 'vitest';
import { COLORIZE_IMAGE_MANIFEST } from './colorize-image.definition';
import { applyColorize } from './colorize-image.processor';

describe('Feature: colorize-image (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(COLORIZE_IMAGE_MANIFEST.id).toBe('colorize-image');
    const px = new Uint8ClampedArray([255, 255, 255, 255]);
    const res = applyColorize(px, 1, 1, { tintColor: '#0000ff', intensity: 100 });
    expect([res[0], res[1], res[2]]).toEqual([0, 0, 255]);
  });
});
