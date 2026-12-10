import { describe, expect, it } from 'vitest';
import {
  buildBorderRadiusCss,
  buildEllipticalBorderRadius,
  buildSimpleBorderRadius,
} from './border-radius.logic';

describe('border-radius.logic', () => {
  it('collapses uniform 4-corner radius into a single shorthand value', () => {
    expect(buildSimpleBorderRadius({ tl: 16, tr: 16, br: 16, bl: 16, unit: 'px' })).toBe('16px');
  });

  it('outputs all 4 corners when asymmetric', () => {
    expect(buildSimpleBorderRadius({ tl: 50, tr: 50, br: 50, bl: 0, unit: '%' })).toBe(
      '50% 50% 50% 0%',
    );
  });

  it('builds 8-value elliptical border-radius CSS', () => {
    const val = buildEllipticalBorderRadius({
      h1: 60,
      h2: 40,
      h3: 50,
      h4: 50,
      v1: 30,
      v2: 70,
      v3: 40,
      v4: 60,
    });
    expect(val).toBe('60% 40% 50% 50% / 30% 70% 40% 60%');
    expect(buildBorderRadiusCss(val)).toBe('border-radius: 60% 40% 50% 50% / 30% 70% 40% 60%;');
  });
});
