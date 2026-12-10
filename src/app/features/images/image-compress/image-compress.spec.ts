import { describe, expect, it } from 'vitest';
import {
  computeCompressionSavings,
  computeTargetDimensions,
  formatBytes,
} from './image-compress.logic';

describe('image-compress.logic', () => {
  it('computes accurate byte reduction and percentage', () => {
    const res = computeCompressionSavings(1000, 400);
    expect(res.savedBytes).toBe(600);
    expect(res.savedPercent).toBe(60);
    expect(res.reduced).toBe(true);
  });

  it('flags when re-encoding increases file size instead of masking it', () => {
    const res = computeCompressionSavings(500, 650);
    expect(res.reduced).toBe(false);
    expect(res.savedPercent).toBe(-30);
  });

  it('scales dimensions proportionally only when exceeding maxWidth', () => {
    expect(computeTargetDimensions(2000, 1000, 1000)).toEqual({ width: 1000, height: 500 });
    expect(computeTargetDimensions(800, 600, 1000)).toEqual({ width: 800, height: 600 });
    expect(formatBytes(2048)).toBe('2.0 KB');
  });
});
