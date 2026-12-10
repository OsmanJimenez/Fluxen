import { describe, expect, it } from 'vitest';
import { computeCountdownParts } from './countdown-timer.logic';
describe('countdown-timer logic', () => {
  it('computes exact days/hours/minutes/seconds remaining', () => {
    const p = computeCountdownParts('2026-01-02T01:02:03Z', new Date('2026-01-01T00:00:00Z'));
    expect(p).toMatchObject({ past: false, days: 1, hours: 1, minutes: 2, seconds: 3 });
  });
});