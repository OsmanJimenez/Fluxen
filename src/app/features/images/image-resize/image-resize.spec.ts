import { describe, expect, it } from 'vitest';
import {
  computeLockedHeight,
  computeLockedWidth,
  scaleByPercent,
} from './image-resize.logic';

describe('image-resize.logic', () => {
  it('computes locked width and height preserving aspect ratio', () => {
    expect(computeLockedHeight(960, 1920, 1080)).toBe(540);
    expect(computeLockedWidth(540, 1920, 1080)).toBe(960);
  });

  it('scales dimensions accurately by percentage and rejects non-positive inputs', () => {
    expect(scaleByPercent(800, 600, 50)).toEqual({ width: 400, height: 300 });
    expect(scaleByPercent(800, 600, 150)).toEqual({ width: 1200, height: 900 });
    expect(() => scaleByPercent(800, 600, 0)).toThrow();
  });
});
