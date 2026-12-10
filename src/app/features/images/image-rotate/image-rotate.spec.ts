import { describe, expect, it } from 'vitest';
import { IMAGE_ROTATE_MANIFEST } from './image-rotate.definition';
import { computeRotatedDimensions, normalizeRightAngle } from './image-rotate.processor';

describe('Feature: image-rotate (Vertical Slice)', () => {
  it('declares an independent transformer manifest', () => {
    expect(IMAGE_ROTATE_MANIFEST.id).toBe('image-rotate');
    expect(IMAGE_ROTATE_MANIFEST.experienceKind).toBe('transformer');
  });

  it('normalizes right angles and rejects invalid angles', () => {
    expect(normalizeRightAngle(-90)).toBe(270);
    expect(normalizeRightAngle(450)).toBe(90);
    expect(() => normalizeRightAngle(45)).toThrow();
  });

  it('swaps width and height on 90° and 270° and preserves them on 0° and 180°', () => {
    expect(computeRotatedDimensions(1200, 800, 90)).toEqual({ width: 800, height: 1200 });
    expect(computeRotatedDimensions(1200, 800, 270)).toEqual({ width: 800, height: 1200 });
    expect(computeRotatedDimensions(1200, 800, 180)).toEqual({ width: 1200, height: 800 });
  });
});
