import { describe, expect, it } from 'vitest';
import { computeWeightedAverage } from './weighted-average.logic';
describe('weighted-average logic', () => {
  it('computes weighted mean accurately', () => {
    const r = computeWeightedAverage('80, 1\n100, 3');
    expect(r.weightedMean).toBe(95);
    expect(r.totalWeight).toBe(4);
  });
});