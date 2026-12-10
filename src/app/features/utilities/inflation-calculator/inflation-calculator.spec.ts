import { describe, expect, it } from 'vitest';
import { computeInflation } from './inflation-calculator.logic';
describe('inflation-calculator logic', () => {
  it('computes future cost and purchasing power', () => {
    const r = computeInflation(100, 10, 2);
    expect(r.futureCost).toBeCloseTo(121, 2);
    expect(r.purchasingPower).toBeCloseTo(82.64, 2);
  });
});