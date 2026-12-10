import { describe, expect, it } from 'vitest';
import {
  calculateFluidClamp,
  evaluateFontSizeAtViewport,
} from './responsive-font-calculator.logic';

describe('responsive-font-calculator.logic', () => {
  it('computes exact CSS clamp() slope and intercept for fluid typography', () => {
    const res = calculateFluidClamp({
      minFontPx: 16,
      maxFontPx: 32,
      minViewportPx: 400,
      maxViewportPx: 1200,
      rootFontPx: 16,
    });

    expect(res.minRem).toBe(1);
    expect(res.maxRem).toBe(2);
    // slope = (32 - 16) / (1200 - 400) = 16 / 800 = 0.02 => 2vw
    expect(res.slopeVw).toBe(2);
    // intercept = 16 - 0.02 * 400 = 8px => 0.5rem
    expect(res.interceptRem).toBe(0.5);
    expect(res.clampExpression).toBe('clamp(1rem, 0.5rem + 2vw, 2rem)');
    expect(res.cssRule).toBe('font-size: clamp(1rem, 0.5rem + 2vw, 2rem);');
  });

  it('evaluates interpolated font sizes across viewports and clamps at boundaries', () => {
    const cfg = {
      minFontPx: 16,
      maxFontPx: 32,
      minViewportPx: 400,
      maxViewportPx: 1200,
      rootFontPx: 16,
    };
    expect(evaluateFontSizeAtViewport(cfg, 300)).toBe(16);
    expect(evaluateFontSizeAtViewport(cfg, 800)).toBe(24);
    expect(evaluateFontSizeAtViewport(cfg, 1600)).toBe(32);
  });

  it('rejects invalid viewport ordering or non-positive sizes', () => {
    expect(() =>
      calculateFluidClamp({
        minFontPx: 16,
        maxFontPx: 32,
        minViewportPx: 1200,
        maxViewportPx: 400,
        rootFontPx: 16,
      }),
    ).toThrow();
    expect(() =>
      calculateFluidClamp({
        minFontPx: 0,
        maxFontPx: 32,
        minViewportPx: 400,
        maxViewportPx: 1200,
        rootFontPx: 16,
      }),
    ).toThrow();
  });
});
