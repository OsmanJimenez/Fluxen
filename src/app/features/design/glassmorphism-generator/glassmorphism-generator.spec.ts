import { describe, expect, it } from 'vitest';
import { buildGlassStyles } from './glassmorphism-generator.logic';

describe('glassmorphism-generator.logic', () => {
  it('generates frosted glass CSS including webkit backdrop-filter prefix', () => {
    const res = buildGlassStyles({
      tintHex: '#ffffff',
      opacity: 0.2,
      blurPx: 14,
      saturatePct: 180,
      borderOpacity: 0.3,
      radiusPx: 16,
    });

    expect(res.background).toBe('rgba(255, 255, 255, 0.2)');
    expect(res.backdropFilter).toBe('blur(14px) saturate(180%)');
    expect(res.cssCode).toContain('-webkit-backdrop-filter: blur(14px) saturate(180%);');
    expect(res.cssCode).toContain('border-radius: 16px;');
  });
});
