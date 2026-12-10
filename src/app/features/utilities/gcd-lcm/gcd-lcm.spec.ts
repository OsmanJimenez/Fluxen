import { describe, expect, it } from 'vitest';
import { computeGcdLcm } from './gcd-lcm.logic';
describe('gcd-lcm logic', () => {
  it('computes GCD and LCM for multiple integers', () => {
    expect(computeGcdLcm('48, 180, 72')).toEqual({ gcd: 12, lcm: 720, count: 3 });
  });
});