import { describe, expect, it } from 'vitest';
import { computePercentageChange } from './percentage-change.logic';
describe('percentage-change logic', () => {
  it('computes +30% increase from 120 to 156', () => {
    const r = computePercentageChange(120, 156);
    expect(r.pctChange).toBeCloseTo(30, 4);
    expect(r.direction).toBe('Aumento');
  });
});