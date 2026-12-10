import { describe, expect, it } from 'vitest';
import { computePixelDiffRgba } from './image-compare.logic';

describe('image-compare.logic', () => {
  it('detects 0% diff for identical RGBA buffers and exact % diff for changed pixels', () => {
    const a = new Uint8ClampedArray([10, 20, 30, 255, 100, 100, 100, 255]);
    const bSame = new Uint8ClampedArray([10, 20, 30, 255, 100, 100, 100, 255]);
    expect(computePixelDiffRgba(a, bSame).diffPercent).toBe(0);

    const bDiff = new Uint8ClampedArray([10, 20, 30, 255, 255, 0, 0, 255]);
    const res = computePixelDiffRgba(a, bDiff);
    expect(res.changedPixels).toBe(1);
    expect(res.totalPixels).toBe(2);
    expect(res.diffPercent).toBe(50);
    // Changed pixel highlighted in magenta (236, 72, 153)
    expect(Array.from(res.diffRgba.slice(4, 8))).toEqual([236, 72, 153, 255]);
  });
});
