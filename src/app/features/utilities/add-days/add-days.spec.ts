import { describe, expect, it } from 'vitest';
import { shiftDateByDays } from './add-days.logic';
describe('add-days logic', () => {
  it('adds and subtracts days across month boundaries', () => {
    expect(shiftDateByDays('2026-01-30', 5).isoDate).toBe('2026-02-04');
    expect(shiftDateByDays('2026-03-01', -1).isoDate).toBe('2026-02-28');
  });
});