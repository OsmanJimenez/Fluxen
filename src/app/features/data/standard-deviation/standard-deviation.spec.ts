import { describe, expect, it } from 'vitest';
import { calculateStandardDeviation } from './standard-deviation.logic';

describe('standard-deviation logic', () => {
  it('computes exact population and sample variance and standard deviation', () => {
    const res = calculateStandardDeviation('2, 4, 4, 4, 5, 5, 7, 9');
    expect(res.mean).toBe(5);
    expect(res.populationVariance).toBe(4);
    expect(res.populationStdDev).toBe(2);
    expect(res.sampleStdDev).toBeCloseTo(2.1381, 4);
  });
});
