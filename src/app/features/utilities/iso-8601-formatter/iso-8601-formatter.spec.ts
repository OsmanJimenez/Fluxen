import { describe, expect, it } from 'vitest';
import { formatDateStandard } from './iso-8601-formatter.logic';
describe('iso-8601-formatter logic', () => {
  it('formats epoch and ISO strings', () => {
    const r = formatDateStandard('2026-01-01T00:00:00Z');
    expect(r.isoUtc).toBe('2026-01-01T00:00:00.000Z');
    expect(r.unixSec).toBe('1767225600');
  });
});