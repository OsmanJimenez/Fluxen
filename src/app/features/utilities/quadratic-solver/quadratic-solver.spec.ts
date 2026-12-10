import { describe, expect, it } from 'vitest';
import { solveQuadratic } from './quadratic-solver.logic';
describe('quadratic-solver logic', () => {
  it('solves real and complex roots', () => {
    const real = solveQuadratic(1, -5, 6);
    expect(real.x1).toBe('3');
    expect(real.x2).toBe('2');
    const cplx = solveQuadratic(1, 0, 4);
    expect(cplx.x1).toContain('2i');
  });
});