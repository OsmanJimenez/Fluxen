import { describe, expect, it } from 'vitest';
import { computeVerticalStitchSize } from './screenshot-stitch-vertical.logic';

describe('screenshot-stitch-vertical.logic', () => {
  it('sums heights plus gaps and takes max width for vertical stitching', () => {
    expect(
      computeVerticalStitchSize(
        [
          { width: 390, height: 844 },
          { width: 412, height: 844 },
        ],
        0,
      ),
    ).toEqual({ width: 412, height: 1688 });
  });
});
