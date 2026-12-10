import { describe, expect, it } from 'vitest';
import { computeGoldenScale, PHI } from './golden-ratio.logic';
describe('golden-ratio logic', () => {
  it('computes golden ratio split and typographic scale', () => {
    const r = computeGoldenScale(100);
    expect(r.major + r.minor).toBeCloseTo(100, 6);
    expect(r.major / r.minor).toBeCloseTo(PHI, 6);
  });
});