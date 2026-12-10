import { describe, expect, it } from 'vitest';
import { calculateCtr } from './ctr-calculator.logic';

describe('ctr-calculator logic', () => {
  it('computes exact CTR%, impressions per click, and clicks for target CTR', () => {
    const res = calculateCtr({ clicks: 1250, impressions: 50000, targetCtrPercent: 4 });
    expect(res.ctrPercent).toBe(2.5);
    expect(res.impressionsPerClick).toBe(40);
    expect(res.clicksForTargetCtr).toBe(2000);
  });
});
