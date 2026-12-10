import { describe, expect, it } from 'vitest';
import { computeHorizontalStitchSize } from './screenshot-stitch-horizontal.logic';

describe('screenshot-stitch-horizontal.logic', () => {
  it('sums widths plus gaps and takes max height for horizontal stitching', () => {
    expect(
      computeHorizontalStitchSize(
        [
          { width: 300, height: 600 },
          { width: 300, height: 640 },
          { width: 300, height: 580 },
        ],
        10,
      ),
    ).toEqual({ width: 920, height: 640 });
  });
});
