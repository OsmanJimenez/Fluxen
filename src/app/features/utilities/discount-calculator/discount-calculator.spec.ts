import { describe, expect, it } from 'vitest';
import { computeDiscount } from './discount-calculator.logic';
describe('discount-calculator logic', () => {
  it('stacks discounts multiplicatively', () => {
    const r = computeDiscount(100, 20, 10);
    expect(r.finalPrice).toBeCloseTo(72, 2);
    expect(r.effectivePct).toBeCloseTo(28, 2);
  });
});