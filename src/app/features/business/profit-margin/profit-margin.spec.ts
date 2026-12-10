import { describe, expect, it } from 'vitest';
import { calculateProfitMargin } from './profit-margin.logic';

describe('profit-margin logic', () => {
  it('computes gross margin %, markup %, unit profit, and total profit', () => {
    const res = calculateProfitMargin({ cost: 60, price: 100, units: 50 });
    expect(res.profitPerUnit).toBe(40);
    expect(res.marginPercent).toBe(40);
    expect(res.markupPercent).toBeCloseTo(66.67, 2);
    expect(res.totalProfit).toBe(2000);
  });
});
