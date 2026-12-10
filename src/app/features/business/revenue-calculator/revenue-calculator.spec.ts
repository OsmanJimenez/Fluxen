import { describe, expect, it } from 'vitest';
import { calculateRevenueProjection } from './revenue-calculator.logic';

describe('revenue-calculator logic', () => {
  it('computes initial MRR, compounded final month revenue, and cumulative total', () => {
    const res = calculateRevenueProjection({ unitsPerMonth: 100, pricePerUnit: 10, monthlyGrowthPercent: 10, months: 3 });
    expect(res.currentMonthlyRevenue).toBe(1000);
    // Month 1: 1000, Month 2: 1100, Month 3: 1210 -> sum = 3310
    expect(res.finalMonthRevenue).toBe(1210);
    expect(res.cumulativeRevenue).toBe(3310);
    expect(res.annualizedRunRate).toBe(14520);
  });
});
