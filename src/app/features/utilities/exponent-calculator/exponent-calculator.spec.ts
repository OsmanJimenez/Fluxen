import { describe, expect, it } from 'vitest';
import { computeExponentAndRoot } from './exponent-calculator.logic';
describe('exponent-calculator logic', () => {
  it('computes powers and odd negative roots', () => {
    expect(computeExponentAndRoot(2, 10).power).toBe(1024);
    expect(computeExponentAndRoot(-27, 3).nthRoot).toBeCloseTo(-3, 6);
  });
});