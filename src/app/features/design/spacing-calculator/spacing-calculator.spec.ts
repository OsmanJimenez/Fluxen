import { describe, expect, it } from 'vitest';
import {
  formatSpacingCss,
  formatSpacingJson,
  generateSpacingScale,
  pxToRem,
  remToPx,
} from './spacing-calculator.logic';

describe('spacing-calculator.logic', () => {
  it('converts px to rem and rem to px accurately for custom root sizes', () => {
    expect(pxToRem(24, 16)).toBe(1.5);
    expect(remToPx(1.5, 16)).toBe(24);
    expect(pxToRem(20, 10)).toBe(2);
    expect(remToPx(2.5, 10)).toBe(25);
  });

  it('rejects non-positive root font sizes', () => {
    expect(() => pxToRem(16, 0)).toThrow();
    expect(() => remToPx(1, -16)).toThrow();
  });

  it('generates distinct progressions for linear, tailwind, geometric, and fibonacci modes', () => {
    const linear = generateSpacingScale({
      baseUnitPx: 8,
      rootFontSizePx: 16,
      mode: 'linear',
      prefix: '--gap',
      steps: 4,
    });
    expect(linear.map((s) => s.px)).toEqual([8, 16, 24, 32]);
    expect(linear[0].cssVar).toBe('--gap-1');

    const fib = generateSpacingScale({
      baseUnitPx: 4,
      rootFontSizePx: 16,
      mode: 'fibonacci',
      prefix: 'space',
      steps: 5,
    });
    expect(fib.map((s) => s.px)).toEqual([4, 4, 8, 12, 20]);
    expect(fib[0].cssVar).toBe('--space-1');

    const geo = generateSpacingScale({
      baseUnitPx: 4,
      rootFontSizePx: 16,
      mode: 'geometric',
      prefix: '--s',
      steps: 3,
    });
    expect(geo.map((s) => s.px)).toEqual([4, 6, 9]);
  });

  it('exports valid CSS custom properties and JSON tokens', () => {
    const scale = generateSpacingScale({
      baseUnitPx: 4,
      rootFontSizePx: 16,
      mode: 'linear',
      prefix: '--sp',
      steps: 2,
    });
    const css = formatSpacingCss(scale);
    expect(css).toContain(':root {');
    expect(css).toContain('--sp-1: 0.25rem; /* 4px */');
    expect(css).toContain('--sp-2: 0.5rem; /* 8px */');

    const parsed = JSON.parse(formatSpacingJson(scale));
    expect(parsed).toEqual({ '1': '0.25rem', '2': '0.5rem' });
  });
});
