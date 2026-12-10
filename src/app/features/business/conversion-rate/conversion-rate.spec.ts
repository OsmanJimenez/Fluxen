import { describe, expect, it } from 'vitest';
import { calculateConversionRate } from './conversion-rate.logic';

describe('conversion-rate logic', () => {
  it('computes exact conversion rate, visitors per conversion, and projected conversions', () => {
    const res = calculateConversionRate({ conversions: 250, visitors: 5000, projectedVisitors: 20000 });
    expect(res.ratePercent).toBe(5);
    expect(res.visitorsPerConversion).toBe(20);
    expect(res.projectedConversions).toBe(1000);
  });
});
