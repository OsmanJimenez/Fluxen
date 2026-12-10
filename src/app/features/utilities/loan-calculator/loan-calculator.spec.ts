import { describe, expect, it } from 'vitest';
import { computeLoanSchedule } from './loan-calculator.logic';
describe('loan-calculator logic', () => {
  it('amortizes loan balance to zero over schedule', () => {
    const r = computeLoanSchedule(10000, 6, 3);
    expect(r.monthlyPayment).toBeCloseTo(304.22, 2);
    expect(r.yearly.length).toBe(3);
    expect(r.yearly[2].balance).toBeCloseTo(0, 1);
  });
});