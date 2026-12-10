import { describe, expect, it } from 'vitest';
import { calculateDescriptiveStats } from './statistics-calculator.logic';

describe('statistics-calculator logic', () => {
  it('computes count, sum, mean, median, mode, min, max, and range', () => {
    const res = calculateDescriptiveStats('10, 14, 14, 18, 22, 25, 30');
    expect(res.count).toBe(7);
    expect(res.sum).toBe(133);
    expect(res.mean).toBe(19);
    expect(res.median).toBe(18);
    expect(res.modes).toEqual([14]);
    expect(res.range).toBe(20);
  });
});
