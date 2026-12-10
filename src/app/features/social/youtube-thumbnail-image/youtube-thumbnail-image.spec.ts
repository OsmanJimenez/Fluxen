import { describe, expect, it } from 'vitest';
import { calculateFitRect, getPrimaryPreset, PRESETS } from './youtube-thumbnail-image.logic';

describe('youtube-thumbnail-image logic', () => {
  it('defines exact platform dimensions (1280x720) and valid cover rect math', () => {
    const primary = getPrimaryPreset();
    expect(PRESETS.length).toBe(1);
    expect(primary.width).toBe(1280);
    expect(primary.height).toBe(720);

    const rect = calculateFitRect(1920, 1080, primary);
    expect(rect.dw).toBeGreaterThanOrEqual(primary.width - 0.01);
    expect(rect.dh).toBeGreaterThanOrEqual(primary.height - 0.01);
  });
});
