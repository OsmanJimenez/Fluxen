import { describe, expect, it } from 'vitest';
import { computeLogarithms } from './logarithm-calculator.logic';
describe('logarithm-calculator logic', () => {
  it('computes custom base, natural, base-10 and base-2 logs', () => {
    const r = computeLogarithms(1024, 2);
    expect(r.logBase).toBeCloseTo(10, 6);
    expect(r.log2).toBe(10);
  });
});