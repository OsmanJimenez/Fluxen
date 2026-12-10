import { describe, expect, it } from 'vitest';
import { buildAsciiTable } from './ascii-table.logic';
describe('ascii-table logic', () => {
  it('generates all 128 ASCII entries and filters accurately', () => {
    expect(buildAsciiTable().length).toBe(128);
    expect(buildAsciiTable('65').some((r) => r.repr === 'A')).toBe(true);
  });
});