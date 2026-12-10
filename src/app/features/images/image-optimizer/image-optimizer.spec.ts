import { describe, expect, it } from 'vitest';
import { WEBP_OPTIMIZER_PRESETS, fitWithinMaxEdge } from './image-optimizer.logic';

describe('image-optimizer.logic', () => {
  it('fits landscape and portrait images within maxEdge without upscaling', () => {
    expect(fitWithinMaxEdge(4000, 2000, 2000)).toEqual({ width: 2000, height: 1000 });
    expect(fitWithinMaxEdge(1500, 3000, 1500)).toEqual({ width: 750, height: 1500 });
    expect(fitWithinMaxEdge(600, 400, 1500)).toEqual({ width: 600, height: 400 });
    expect(fitWithinMaxEdge(3200, 1800, null)).toEqual({ width: 3200, height: 1800 });
  });

  it('ships four WebP optimization presets with valid quality bounds', () => {
    expect(WEBP_OPTIMIZER_PRESETS).toHaveLength(4);
    for (const p of WEBP_OPTIMIZER_PRESETS) {
      expect(p.quality).toBeGreaterThan(0.5);
      expect(p.quality).toBeLessThanOrEqual(1);
    }
  });
});
