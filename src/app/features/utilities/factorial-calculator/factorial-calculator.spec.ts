import { describe, expect, it } from 'vitest';
import { computeBigFactorial } from './factorial-calculator.logic';
describe('factorial-calculator logic', () => {
  it('computes exact BigInt factorial and trailing zeros', () => {
    const r = computeBigFactorial(20);
    expect(r.value).toBe('2432902008176640000');
    expect(r.trailingZeros).toBe(4);
  });
});