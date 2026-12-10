import { describe, expect, it } from 'vitest';
import { calculatePercentiles } from './percentile-calculator.logic';

describe('percentile-calculator logic', () => {
  it('computes Q1, median, Q3, IQR, and P90 using linear interpolation', () => {
    const res = calculatePercentiles('10, 20, 30, 40, 50', 90);
    expect(res.q1).toBe(20);
    expect(res.median).toBe(30);
    expect(res.q3).toBe(40);
    expect(res.iqr).toBe(20);
    expect(res.p90).toBe(46);
  });
});
