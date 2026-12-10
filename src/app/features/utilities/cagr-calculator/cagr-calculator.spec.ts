import { describe, expect, it } from 'vitest';
import { computeCagr } from './cagr-calculator.logic';
describe('cagr-calculator logic', () => {
  it('computes exact CAGR for doubling in 5 years', () => {
    const r = computeCagr(100, 200, 5);
    expect(r.cagrPct).toBeCloseTo(14.87, 2);
  });
});