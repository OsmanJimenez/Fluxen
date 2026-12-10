import { describe, expect, it } from 'vitest';
import { calculateFitRect, getPrimaryPreset, PRESETS } from './social-image-resizer.logic';

describe('social-image-resizer logic', () => {
  it('defines exact platform dimensions (1080x1080) and valid cover rect math', () => {
    const primary = getPrimaryPreset();
    expect(PRESETS.length).toBe(9);
    expect(primary.width).toBe(1080);
    expect(primary.height).toBe(1080);

    const rect = calculateFitRect(1920, 1080, primary);
    expect(rect.dw).toBeGreaterThanOrEqual(primary.width - 0.01);
    expect(rect.dh).toBeGreaterThanOrEqual(primary.height - 0.01);
  });
});
