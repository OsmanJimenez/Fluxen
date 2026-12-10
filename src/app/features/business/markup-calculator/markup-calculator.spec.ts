import { describe, expect, it } from 'vitest';
import { calculateMarkup } from './markup-calculator.logic';

describe('markup-calculator logic', () => {
  it('computes selling price, gross profit, and equivalent gross margin from cost and markup', () => {
    const res = calculateMarkup({ cost: 80, markupPercent: 50 });
    expect(res.sellingPrice).toBe(120);
    expect(res.grossProfit).toBe(40);
    expect(res.grossMarginPercent).toBeCloseTo(33.33, 2);
  });
});
