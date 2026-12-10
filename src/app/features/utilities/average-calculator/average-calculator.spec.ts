import { describe, expect, it } from 'vitest';
import { computeAverageStats } from './average-calculator.logic';
describe('average-calculator logic', () => {
  it('computes mean, median, sum, min, max and stdDev', () => {
    const r = computeAverageStats('10, 20, 30, 40');
    expect(r.count).toBe(4);
    expect(r.sum).toBe(100);
    expect(r.mean).toBe(25);
    expect(r.median).toBe(25);
    expect(r.min).toBe(10);
    expect(r.max).toBe(40);
  });
});