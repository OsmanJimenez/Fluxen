import { describe, expect, it } from 'vitest';
import { computeFuelCost } from './fuel-cost-calculator.logic';
describe('fuel-cost-calculator logic', () => {
  it('computes liters and trip cost', () => {
    const r = computeFuelCost(200, 8, 1.5);
    expect(r.litersNeeded).toBe(16);
    expect(r.totalCost).toBe(24);
  });
});