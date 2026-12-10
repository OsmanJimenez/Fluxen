import { describe, expect, it } from 'vitest';
import { computeSip } from './sip-calculator.logic';
describe('sip-calculator logic', () => {
  it('computes SIP future value with compounding', () => {
    const r = computeSip(100, 12, 1);
    expect(r.invested).toBe(1200);
    expect(r.futureValue).toBeCloseTo(1280.93, 2);
  });
});