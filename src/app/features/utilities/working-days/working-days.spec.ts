import { describe, expect, it } from 'vitest';
import { computeWorkingDays } from './working-days.logic';
describe('working-days logic', () => {
  it('excludes weekends and listed holidays', () => {
    const r = computeWorkingDays('2026-01-01', '2026-01-07', '2026-01-01');
    expect(r.workingDays).toBe(4);
    expect(r.excludedHolidays).toBe(1);
    expect(r.weekendDays).toBe(2);
  });
});