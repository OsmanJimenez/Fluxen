import { describe, expect, it } from 'vitest';
import { computeModulo } from './modulo-calculator.logic';
describe('modulo-calculator logic', () => {
  it('distinguishes Euclidean modulo from truncated remainder for negatives', () => {
    const r = computeModulo(-17, 5);
    expect(r.modulo).toBe(3);
    expect(r.remainder).toBe(-2);
    expect(r.quotient).toBe(-3);
  });
});