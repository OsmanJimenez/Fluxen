import { describe, expect, it } from 'vitest';
import { computeCompoundInterest } from './compound-interest.logic';
describe('compound-interest logic', () => {
  it('computes compound growth on principal without contributions', () => {
    const r = computeCompoundInterest(1000, 0, 10, 2, 1);
    expect(r.finalAmount).toBeCloseTo(1210, 2);
    expect(r.totalInterest).toBeCloseTo(210, 2);
  });
});