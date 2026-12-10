import { describe, expect, it } from 'vitest';
import { computeMortgage } from './mortgage-calculator.logic';
describe('mortgage-calculator logic', () => {
  it('computes 30-year mortgage with down payment and tax', () => {
    const r = computeMortgage(300000, 20, 6, 30, 2400);
    expect(r.loanAmount).toBe(240000);
    expect(r.principalAndInterest).toBeCloseTo(1438.92, 2);
    expect(r.totalMonthly).toBeCloseTo(1638.92, 2);
  });
});