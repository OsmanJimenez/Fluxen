import { describe, expect, it } from 'vitest';
import { convertTimeZones } from './timezone-converter.logic';
describe('timezone-converter logic', () => {
  it('formats an instant across IANA time zones', () => {
    const rows = convertTimeZones('2026-06-15T12:00:00Z');
    expect(rows.length).toBeGreaterThanOrEqual(5);
    expect(rows[0].zone).toBe('UTC');
  });
});