import { describe, expect, it } from 'vitest';
import { computeRunningPace } from './pace-calculator.logic';
describe('pace-calculator logic', () => {
  it('computes 5:00/km pace for 10k in 50 minutes', () => {
    const r = computeRunningPace(10, 50, 0);
    expect(r.pacePerKm).toBe('5:00');
    expect(r.speedKmh).toBeCloseTo(12, 2);
  });
});