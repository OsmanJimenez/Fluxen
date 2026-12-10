import { describe, expect, it } from 'vitest';
import { calculateCommission } from './commission-calculator.logic';

describe('commission-calculator logic', () => {
  it('computes commission earned, total compensation, and effective rate', () => {
    const res = calculateCommission({ salesAmount: 25000, commissionRate: 8, baseSalary: 1500, bonus: 250 });
    expect(res.commissionEarned).toBe(2000);
    expect(res.totalEarnings).toBe(3750);
    expect(res.effectiveRatePercent).toBe(15);
  });
});
