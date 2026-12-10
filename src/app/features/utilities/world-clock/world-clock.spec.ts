import { describe, expect, it } from 'vitest';
import { getWorldClockSnapshot } from './world-clock.logic';
describe('world-clock logic', () => {
  it('returns formatted times for all world cities', () => {
    const snap = getWorldClockSnapshot(new Date('2026-06-15T12:00:00Z'));
    expect(snap.length).toBeGreaterThanOrEqual(8);
    expect(snap[0].time).toContain('12:00:00');
  });
});