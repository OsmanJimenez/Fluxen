import { describe, expect, it } from 'vitest';
import { computeBatchCropPreview } from './batch-crop.logic';

describe('batch-crop.logic', () => {
  it('computes centered crop box for 1:1 square and 9:16 vertical from 1920x1080', () => {
    expect(computeBatchCropPreview(1920, 1080, 1)).toEqual({
      sx: 420,
      sy: 0,
      sw: 1080,
      sh: 1080,
    });
    const vertical = computeBatchCropPreview(1920, 1080, 9 / 16);
    expect(vertical.sh).toBe(1080);
    expect(vertical.sw).toBe(608);
  });
});
