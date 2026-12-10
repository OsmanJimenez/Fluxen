import { describe, expect, it } from 'vitest';
import { computeElectricityCost } from './electricity-cost-calculator.logic';
describe('electricity-cost-calculator logic', () => {
  it('computes kWh and periodic costs', () => {
    const r = computeElectricityCost(1000, 2, 0.2);
    expect(r.dailyKwh).toBe(2);
    expect(r.dailyCost).toBeCloseTo(0.4, 4);
    expect(r.monthlyCost).toBeCloseTo(12, 4);
  });
});