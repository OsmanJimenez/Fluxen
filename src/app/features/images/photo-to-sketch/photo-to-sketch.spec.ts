import { describe, expect, it } from 'vitest';
import { PHOTO_TO_SKETCH_MANIFEST } from './photo-to-sketch.definition';
import { applyPhotoToSketch } from './photo-to-sketch.processor';

describe('Feature: photo-to-sketch (Decoupled Vertical Slice)', () => {
  it('declares its own manifest and executes real pixel transformation', () => {
    expect(PHOTO_TO_SKETCH_MANIFEST.id).toBe('photo-to-sketch');
    const flat = new Uint8ClampedArray(9 * 4).fill(120);
    const out = applyPhotoToSketch(flat, 3, 3);
    expect(out[4 * 4]).toBe(255);
  });
});
