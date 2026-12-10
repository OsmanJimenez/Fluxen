import { describe, expect, it } from 'vitest';
import { computeEvenThumbnailTimes } from './video-thumbnails.logic';

describe('video-thumbnails logic', () => {
  it('computes evenly spaced centered timestamps across video duration', () => {
    expect(computeEvenThumbnailTimes(10, 4)).toEqual([1.25, 3.75, 6.25, 8.75]);
  });
});
