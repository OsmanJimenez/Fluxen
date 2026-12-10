import { describe, expect, it } from 'vitest';
import { computeDateDiff } from './date-difference.logic';
describe('date-difference logic', () => {
  it('computes total days and business days', () => {
    const r = computeDateDiff('2026-01-05', '2026-01-12'); // Mon -> Mon
    expect(r.days).toBe(7);
    expect(r.businessDays).toBe(5);
  });
});