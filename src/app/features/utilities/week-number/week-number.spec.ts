import { describe, expect, it } from 'vitest';
import { computeIsoWeekInfo } from './week-number.logic';
describe('week-number logic', () => {
  it('computes ISO week 1 and day of year accurately', () => {
    const r = computeIsoWeekInfo('2026-01-01');
    expect(r.isoYear).toBe(2026);
    expect(r.isoWeek).toBe(1);
    expect(r.dayOfYear).toBe(1);
  });
});