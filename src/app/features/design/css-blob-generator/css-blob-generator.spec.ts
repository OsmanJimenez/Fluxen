import { describe, expect, it } from 'vitest';
import { buildBlobCss, generateBlobShape } from './css-blob-generator.logic';

describe('css-blob-generator.logic', () => {
  it('generates deterministic complementary 8-value border-radius pairs for a given seed', () => {
    const a = generateBlobShape(42, 50);
    const b = generateBlobShape(42, 50);
    const c = generateBlobShape(99, 50);

    expect(a.borderRadius).toBe(b.borderRadius);
    expect(a.borderRadius).not.toBe(c.borderRadius);
    expect(a.topLeftH + a.topRightH).toBe(100);
    expect(a.bottomRightH + a.bottomLeftH).toBe(100);
    expect(a.topLeftV + a.bottomLeftV).toBe(100);
    expect(a.topRightV + a.bottomRightV).toBe(100);
  });

  it('formats CSS with gradient or solid background', () => {
    const css = buildBlobCss({
      borderRadius: '40% 60% 55% 45% / 35% 65% 35% 65%',
      sizePx: 200,
      colorStart: '#2563eb',
      colorEnd: '#06b6d4',
      useGradient: true,
    });
    expect(css).toContain('width: 200px;');
    expect(css).toContain('linear-gradient(135deg, #2563eb, #06b6d4)');
    expect(css).toContain('border-radius: 40% 60% 55% 45% / 35% 65% 35% 65%;');
  });
});
