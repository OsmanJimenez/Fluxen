import { describe, expect, it } from 'vitest';
import { computeBmi } from './bmi-calculator.logic';
describe('bmi-calculator logic', () => {
  it('computes BMI and WHO category', () => {
    const r = computeBmi(70, 175);
    expect(r.bmi).toBeCloseTo(22.86, 2);
    expect(r.category).toBe('Peso normal');
  });
});