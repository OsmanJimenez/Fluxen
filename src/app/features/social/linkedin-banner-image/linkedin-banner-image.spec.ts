import { describe, expect, it } from 'vitest';
import { calculateFitRect, getPrimaryPreset, PRESETS } from './linkedin-banner-image.logic';

describe('linkedin-banner-image logic', () => {
  it('defines exact platform dimensions (1584x396) and valid cover rect math', () => {
    const primary = getPrimaryPreset();
    expect(PRESETS.length).toBe(1);
    expect(primary.width).toBe(1584);
    expect(primary.height).toBe(396);

    const rect = calculateFitRect(1920, 1080, primary);
    expect(rect.dw).toBeGreaterThanOrEqual(primary.width - 0.01);
    expect(rect.dh).toBeGreaterThanOrEqual(primary.height - 0.01);
  });
});
