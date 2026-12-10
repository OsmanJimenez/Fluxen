import { describe, expect, it } from 'vitest';
import { calculateFitRect, getPrimaryPreset, PRESETS } from './youtube-banner-image.logic';

describe('youtube-banner-image logic', () => {
  it('defines exact platform dimensions (2560x1440) and valid cover rect math', () => {
    const primary = getPrimaryPreset();
    expect(PRESETS.length).toBe(1);
    expect(primary.width).toBe(2560);
    expect(primary.height).toBe(1440);

    const rect = calculateFitRect(1920, 1080, primary);
    expect(rect.dw).toBeGreaterThanOrEqual(primary.width - 0.01);
    expect(rect.dh).toBeGreaterThanOrEqual(primary.height - 0.01);
  });
});
