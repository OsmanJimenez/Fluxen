import { describe, expect, it } from 'vitest';
import { computeSimpleInterest } from './simple-interest.logic';
describe('simple-interest logic', () => {
  it('computes P * r * t', () => {
    expect(computeSimpleInterest(1000, 5, 4)).toEqual({ interest: 200, total: 1200 });
  });
});