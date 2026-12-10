import { describe, expect, it } from 'vitest';
import { calculateBreakEven } from './break-even-calculator.logic';

describe('break-even-calculator logic', () => {
  it('calculates exact break-even units, revenue, contribution margin, and target units', () => {
    const res = calculateBreakEven({ fixedCosts: 12000, pricePerUnit: 50, variableCost: 20, targetProfit: 3000 });
    expect(res.contributionMargin).toBe(30);
    expect(res.contributionRatioPercent).toBe(60);
    expect(res.breakEvenUnits).toBe(400);
    expect(res.breakEvenRevenue).toBe(20000);
    expect(res.targetProfitUnits).toBe(500);
  });

  it('rejects non-positive contribution margin', () => {
    expect(() => calculateBreakEven({ fixedCosts: 1000, pricePerUnit: 20, variableCost: 25, targetProfit: 0 })).toThrow();
  });
});
