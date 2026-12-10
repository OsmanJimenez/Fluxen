import { describe, expect, it } from 'vitest';
import { computeEmi } from './emi-calculator.logic';
describe('emi-calculator logic', () => {
  it('computes monthly EMI accurately', () => {
    const r = computeEmi(12000, 12, 12);
    expect(r.emi).toBeCloseTo(1066.19, 2);
  });
});