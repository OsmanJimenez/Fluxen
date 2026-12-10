import { describe, expect, it } from 'vitest';
import { REMOVE_WHITE_BACKGROUND_MANIFEST } from './remove-white-background.definition';
import { removeWhiteBackground } from './remove-white-background.processor';

describe('Feature: remove-white-background (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(REMOVE_WHITE_BACKGROUND_MANIFEST.id).toBe('remove-white-background');
    const px = new Uint8ClampedArray([252, 252, 252, 255, 20, 80, 200, 255]);
    const out = removeWhiteBackground(px, 2, 1, 20);
    expect(out[3]).toBe(0);
    expect(out[7]).toBe(255);
  });
});
