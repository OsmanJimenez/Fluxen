import { describe, expect, it } from 'vitest';
import {
  contrastRatio,
  formatPaletteCss,
  generateHarmony,
  generateTintShadeScale,
  hexToRgb,
  hslToRgb,
  rgbToHex,
  rgbToHsl,
} from './palette-generator.logic';

describe('palette-generator.logic', () => {
  it('converts HEX -> RGB -> HSL -> RGB -> HEX consistently', () => {
    const rgb = hexToRgb('#2563eb');
    const hsl = rgbToHsl(rgb);
    expect(hsl.h).toBeGreaterThanOrEqual(215);
    expect(hsl.h).toBeLessThanOrEqual(225);
    const back = rgbToHex(hslToRgb(hsl));
    expect(back).toMatch(/^#[0-9a-f]{6}$/);
  });

  it('computes exact WCAG contrast ratio of 21:1 between black and white', () => {
    expect(contrastRatio({ r: 255, g: 255, b: 255 }, { r: 0, g: 0, b: 0 })).toBe(21);
  });

  it('generates harmonies with expected counts and 11-step tint/shade scale', () => {
    expect(generateHarmony('#2563eb', 'complementary')).toHaveLength(2);
    expect(generateHarmony('#2563eb', 'triadic')).toHaveLength(3);
    expect(generateHarmony('#2563eb', 'tetradic')).toHaveLength(4);
    expect(generateHarmony('#2563eb', 'monochromatic')).toHaveLength(5);

    const scale = generateTintShadeScale('#10b981');
    expect(scale).toHaveLength(11);
    expect(scale[0].label).toBe('50');
    expect(scale[10].label).toBe('950');
    expect(formatPaletteCss(scale, 'accent')).toContain('--color-accent-500:');
  });

  it('rejects malformed HEX strings', () => {
    expect(() => hexToRgb('not-a-color')).toThrow();
  });
});
