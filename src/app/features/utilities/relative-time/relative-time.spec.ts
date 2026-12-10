import { describe, expect, it } from 'vitest';
import { formatRelativeTime } from './relative-time.logic';
describe('relative-time logic', () => {
  it('computes relative time in days', () => {
    const now = new Date('2026-01-10T00:00:00Z');
    const r = formatRelativeTime('2026-01-13T00:00:00Z', now, 'en');
    expect(r.label).toBe('in 3 days');
  });
});