import { describe, expect, it } from 'vitest';
import { computeAdjustedDuration } from './video-speed.logic';

describe('video-speed logic', () => {
  it('computes adjusted playback duration for 2x and 0.5x speeds', () => {
    expect(computeAdjustedDuration(60, 2)).toBe(30);
    expect(computeAdjustedDuration(60, 0.5)).toBe(120);
  });
});
