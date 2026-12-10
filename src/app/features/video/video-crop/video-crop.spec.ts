import { describe, expect, it } from 'vitest';
import { computeCenteredVideoCrop } from './video-crop.logic';

describe('video-crop logic', () => {
  it('computes centered even-pixel crop rectangles for 1:1 and 9:16', () => {
    expect(computeCenteredVideoCrop(1920, 1080, '1:1')).toEqual({ left: 420, top: 0, width: 1080, height: 1080 });
    const vertical = computeCenteredVideoCrop(1920, 1080, '9:16');
    expect(vertical.height).toBe(1080);
    expect(vertical.width % 2).toBe(0);
  });
});
