import { describe, expect, it } from 'vitest';
import { computeExactAge } from './age-calculator.logic';
describe('age-calculator logic', () => {
  it('computes exact years, months and days', () => {
    const r = computeExactAge('2000-01-10', '2026-03-15');
    expect(r.years).toBe(26);
    expect(r.months).toBe(2);
    expect(r.days).toBe(5);
  });
});