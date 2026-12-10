import { describe, expect, it } from 'vitest';
import { sumDurations } from './duration-calculator.logic';
describe('duration-calculator logic', () => {
  it('sums human and HH:MM:SS durations and formats ISO 8601', () => {
    const r = sumDurations('1h 30m\n0:45:10');
    expect(r.hms).toBe('02:15:10');
    expect(r.iso8601).toBe('PT2H15M10S');
  });
});