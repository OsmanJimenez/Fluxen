import { describe, expect, it } from 'vitest';
import { computeRoi } from './roi-calculator.logic';
describe('roi-calculator logic', () => {
  it('computes total and annualized ROI', () => {
    const r = computeRoi(1000, 1440, 2);
    expect(r.roiPct).toBeCloseTo(44, 2);
    expect(r.annualizedPct).toBeCloseTo(20, 2);
  });
});