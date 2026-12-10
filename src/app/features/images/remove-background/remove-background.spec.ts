import { describe, expect, it } from 'vitest';
import { REMOVE_BACKGROUND_MANIFEST } from './remove-background.definition';
import { removeSolidBackground } from './remove-background.processor';

describe('Feature: remove-background (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(REMOVE_BACKGROUND_MANIFEST.id).toBe('remove-background');
    const px = new Uint8ClampedArray([10, 20, 30, 255, 240, 200, 10, 255]);
    const out = removeSolidBackground(px, 2, 1, 15);
    expect(out[3]).toBe(0);
    expect(out[7]).toBe(255);
  });
});
