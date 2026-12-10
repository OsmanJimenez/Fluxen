import { describe, expect, it } from 'vitest';
import { rotatedDimensions } from './batch-rotate.logic';

describe('batch-rotate.logic', () => {
  it('swaps width and height for 90 and 270 degrees and preserves for 0 and 180', () => {
    expect(rotatedDimensions(1200, 800, 90)).toEqual({ width: 800, height: 1200 });
    expect(rotatedDimensions(1200, 800, 270)).toEqual({ width: 800, height: 1200 });
    expect(rotatedDimensions(1200, 800, 180)).toEqual({ width: 1200, height: 800 });
    expect(rotatedDimensions(1200, 800, 0)).toEqual({ width: 1200, height: 800 });
  });
});
