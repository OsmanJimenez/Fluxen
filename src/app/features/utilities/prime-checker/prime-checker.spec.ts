import { describe, expect, it } from 'vitest';
import { analyzePrime } from './prime-checker.logic';
describe('prime-checker logic', () => {
  it('identifies primes, factorizes composites and finds next prime', () => {
    expect(analyzePrime(997).isPrime).toBe(true);
    expect(analyzePrime(360).factorization).toBe('2 × 2 × 2 × 3 × 3 × 5');
    expect(analyzePrime(14).nextPrime).toBe(17);
  });
});