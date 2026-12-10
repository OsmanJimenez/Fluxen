import { describe, expect, it } from 'vitest';
import { calculateFitRect, getPrimaryPreset, PRESETS } from './profile-picture-maker.logic';

describe('profile-picture-maker logic', () => {
  it('defines exact platform dimensions (800x800) and valid cover rect math', () => {
    const primary = getPrimaryPreset();
    expect(PRESETS.length).toBe(2);
    expect(primary.width).toBe(800);
    expect(primary.height).toBe(800);

    const rect = calculateFitRect(1920, 1080, primary);
    expect(rect.dw).toBeGreaterThanOrEqual(primary.width - 0.01);
    expect(rect.dh).toBeGreaterThanOrEqual(primary.height - 0.01);
  });
});
