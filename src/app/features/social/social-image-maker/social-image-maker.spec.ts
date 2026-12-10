import { describe, expect, it } from 'vitest';
import { calculateFitRect, getPrimaryPreset, PRESETS } from './social-image-maker.logic';

describe('social-image-maker logic', () => {
  it('defines exact platform dimensions (1200x630) and valid cover rect math', () => {
    const primary = getPrimaryPreset();
    expect(PRESETS.length).toBe(3);
    expect(primary.width).toBe(1200);
    expect(primary.height).toBe(630);

    const rect = calculateFitRect(1920, 1080, primary);
    expect(rect.dw).toBeGreaterThanOrEqual(primary.width - 0.01);
    expect(rect.dh).toBeGreaterThanOrEqual(primary.height - 0.01);
  });
});
