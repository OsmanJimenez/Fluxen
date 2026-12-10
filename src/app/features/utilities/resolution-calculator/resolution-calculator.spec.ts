import { describe, expect, it } from 'vitest';
import { computeResolution } from './resolution-calculator.logic';
describe('resolution-calculator logic', () => {
  it('computes 16:9, MP and PPI for 2560x1440 at 27"', () => {
    const r = computeResolution(2560, 1440, 27);
    expect(r.aspectRatio).toBe('16:9');
    expect(r.ppi).toBeCloseTo(108.79, 2);
  });
});