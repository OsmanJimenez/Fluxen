import { describe, expect, it } from 'vitest';
import { computeTimeArithmetic } from './time-calculator.logic';
describe('time-calculator logic', () => {
  it('adds and subtracts HMS intervals', () => {
    expect(computeTimeArithmetic(2, 45, 30, '+', 1, 30, 45).formatted).toBe('04:16:15');
    expect(computeTimeArithmetic(1, 0, 0, '-', 1, 30, 0).formatted).toBe('-00:30:00');
  });
});