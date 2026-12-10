import { describe, expect, it } from 'vitest';
import { computeSavingsGoal } from './savings-goal.logic';
describe('savings-goal logic', () => {
  it('computes months to reach goal at 0% interest', () => {
    expect(computeSavingsGoal(1000, 200, 100, 0).months).toBe(8);
  });
});