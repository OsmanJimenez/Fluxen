import { describe, expect, it } from 'vitest';
import { calculateFitRect, getPrimaryPreset, PRESETS } from './linkedin-post-image.logic';

describe('linkedin-post-image logic', () => {
  it('defines exact platform dimensions (1200x627) and valid cover rect math', () => {
    const primary = getPrimaryPreset();
    expect(PRESETS.length).toBe(2);
    expect(primary.width).toBe(1200);
    expect(primary.height).toBe(627);

    const rect = calculateFitRect(1920, 1080, primary);
    expect(rect.dw).toBeGreaterThanOrEqual(primary.width - 0.01);
    expect(rect.dh).toBeGreaterThanOrEqual(primary.height - 0.01);
  });
});
