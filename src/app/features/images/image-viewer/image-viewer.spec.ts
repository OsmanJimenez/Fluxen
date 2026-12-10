import { describe, expect, it } from 'vitest';
import {
  clampViewerZoom,
  nextRotation,
  nextSlideIndex,
} from './image-viewer.logic';

describe('image-viewer.logic', () => {
  it('wraps gallery slide indices cleanly in both directions', () => {
    expect(nextSlideIndex(0, 3, -1)).toBe(2);
    expect(nextSlideIndex(2, 3, 1)).toBe(0);
    expect(nextSlideIndex(1, 3, 1)).toBe(2);
  });

  it('clamps zoom to [25, 400] and wraps rotation modulo 360', () => {
    expect(clampViewerZoom(10)).toBe(25);
    expect(clampViewerZoom(600)).toBe(400);
    expect(nextRotation(270, 90)).toBe(0);
  });
});
