import { describe, expect, it } from 'vitest';
import { computeFraction } from './fraction-calculator.logic';
describe('fraction-calculator logic', () => {
  it('adds and simplifies fractions', () => {
    const r = computeFraction(3, 4, '+', 5, 6);
    expect(r.simplified).toBe('19/12');
    expect(r.mixed).toBe('1 7/12');
  });
});