import { describe, expect, it } from 'vitest';
import { calculateCpm } from './cpm-calculator.logic';

describe('cpm-calculator logic', () => {
  it('computes exact CPM and projected budget', () => {
    const res = calculateCpm({ adSpend: 450, impressions: 75000, targetImpressions: 250000 });
    expect(res.cpm).toBe(6);
    expect(res.projectedBudget).toBe(1500);
  });
});
