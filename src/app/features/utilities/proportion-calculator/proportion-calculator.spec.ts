import { describe, expect, it } from 'vitest';
import { solveProportion } from './proportion-calculator.logic';
describe('proportion-calculator logic', () => {
  it('solves a:b = c:x', () => {
    expect(solveProportion(4, 6, 10).x).toBe(15);
  });
});