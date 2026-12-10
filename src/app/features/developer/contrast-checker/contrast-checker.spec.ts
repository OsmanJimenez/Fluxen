import { describe, expect, it } from 'vitest';
import { computeWcagContrast } from './contrast-checker.logic';
describe('contrast-checker logic', () => {
  it('computes 21:1 contrast for black on white', () => {
    const r = computeWcagContrast('#000000', '#ffffff');
    expect(r.ratio).toBeCloseTo(21, 2);
    expect(r.aaaNormal).toBe(true);
  });
});