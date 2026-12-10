import { describe, expect, it } from 'vitest';
import { computeFreelanceRate } from './freelance-rate-calculator.logic';
describe('freelance-rate-calculator logic', () => {
  it('computes gross revenue and hourly rate', () => {
    const r = computeFreelanceRate(60000, 0, 25, 40, 50);
    expect(r.grossAnnual).toBeCloseTo(80000, 2);
    expect(r.hourlyRate).toBeCloseTo(40, 2);
  });
});