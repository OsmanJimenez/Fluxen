import { describe, expect, it } from 'vitest';
import { IMAGE_CROP_MANIFEST } from './image-crop.definition';
import { clampCropRect, computePresetCropRect } from './image-crop.processor';

describe('Feature: image-crop (Vertical Slice)', () => {
  it('declares an independent editor manifest', () => {
    expect(IMAGE_CROP_MANIFEST.id).toBe('image-crop');
    expect(IMAGE_CROP_MANIFEST.experienceKind).toBe('editor');
  });

  it('clamps out-of-bounds crop rectangles safely inside image bounds', () => {
    expect(clampCropRect({ x: -20, y: 50, width: 9999, height: 100 }, 800, 600)).toEqual({
      x: 0,
      y: 50,
      width: 800,
      height: 100,
    });
    expect(() => clampCropRect({ x: 0, y: 0, width: 10, height: 10 }, 0, 100)).toThrow();
  });

  it('computes centered aspect-ratio crop presets accurately', () => {
    const square = computePresetCropRect(1600, 900, 1);
    expect(square).toEqual({ x: 350, y: 0, width: 900, height: 900 });

    const wide = computePresetCropRect(1000, 1000, 16 / 9);
    expect(wide.width).toBe(1000);
    expect(wide.height).toBe(563);
  });
});
