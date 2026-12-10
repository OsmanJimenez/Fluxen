import { describe, expect, it } from 'vitest';
import { calculateCpc } from './cpc-calculator.logic';

describe('cpc-calculator logic', () => {
  it('calculates exact CPC, clicks per $100, and target budget', () => {
    const res = calculateCpc({ adSpend: 640, clicks: 800, targetClicks: 2500 });
    expect(res.cpc).toBe(0.8);
    expect(res.clicksPer100).toBe(125);
    expect(res.estimatedBudget).toBe(2000);
  });
});
