import { describe, expect, it } from 'vitest';
import { calculateRoas } from './roas-calculator.logic';

describe('roas-calculator logic', () => {
  it('computes ROAS multiplier, break-even ROAS, and net profit after ad spend', () => {
    const res = calculateRoas({ adRevenue: 8400, adSpend: 2000, grossMarginPercent: 50 });
    expect(res.roas).toBe(4.2);
    expect(res.roasPercent).toBe(420);
    expect(res.breakEvenRoas).toBe(2);
    expect(res.netProfitAfterAds).toBe(2200);
  });
});
