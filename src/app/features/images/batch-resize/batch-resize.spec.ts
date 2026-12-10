import { describe, expect, it } from 'vitest';
import { previewBatchResizeDimensions } from './batch-resize.logic';

describe('batch-resize.logic', () => {
  it('computes proportional width, height, percent, and exact batch dimensions', () => {
    expect(
      previewBatchResizeDimensions(2000, 1000, {
        mode: 'fit-width',
        width: 1000,
        height: 500,
        percent: 50,
        format: 'webp',
      }),
    ).toEqual({ width: 1000, height: 500 });

    expect(
      previewBatchResizeDimensions(2000, 1000, {
        mode: 'fit-height',
        width: 1000,
        height: 400,
        percent: 50,
        format: 'webp',
      }),
    ).toEqual({ width: 800, height: 400 });

    expect(
      previewBatchResizeDimensions(2000, 1000, {
        mode: 'percent',
        width: 0,
        height: 0,
        percent: 25,
        format: 'png',
      }),
    ).toEqual({ width: 500, height: 250 });

    expect(
      previewBatchResizeDimensions(2000, 1000, {
        mode: 'exact',
        width: 600,
        height: 600,
        percent: 100,
        format: 'jpg',
      }),
    ).toEqual({ width: 600, height: 600 });
  });
});
