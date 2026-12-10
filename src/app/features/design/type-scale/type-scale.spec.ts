import { describe, expect, it } from 'vitest';
import { formatTypeScaleCss, generateTypeScale } from './type-scale.logic';

describe('type-scale.logic', () => {
  it('computes geometric modular scale steps accurately', () => {
    const steps = generateTypeScale(16, 1.25, 16, 3, 1);
    expect(steps.map((s) => s.name)).toEqual(['h3', 'h4', 'h5', 'body', 'sm']);
    const body = steps.find((s) => s.name === 'body')!;
    const h5 = steps.find((s) => s.name === 'h5')!;
    const sm = steps.find((s) => s.name === 'sm')!;
    expect(body.px).toBe(16);
    expect(body.rem).toBe(1);
    expect(h5.px).toBe(20);
    expect(h5.rem).toBe(1.25);
    expect(sm.px).toBe(12.8);
  });

  it('rejects ratios <= 1 or non-positive base size', () => {
    expect(() => generateTypeScale(16, 1, 16)).toThrow();
    expect(() => generateTypeScale(0, 1.25, 16)).toThrow();
  });

  it('formats CSS custom properties with px and line-height comments', () => {
    const css = formatTypeScaleCss(generateTypeScale(16, 1.5, 16, 1, 0));
    expect(css).toContain('--text-h5: 1.5rem; /* 24px');
    expect(css).toContain('--text-body: 1rem; /* 16px');
  });
});
