import { describe, expect, it } from 'vitest';
import { computeSalaryBreakdown } from './salary-calculator.logic';
describe('salary-calculator logic', () => {
  it('converts hourly to annual and monthly', () => {
    const r = computeSalaryBreakdown('hourly', 50, 40, 52);
    expect(r.annual).toBe(104000);
    expect(r.hourly).toBe(50);
  });
});