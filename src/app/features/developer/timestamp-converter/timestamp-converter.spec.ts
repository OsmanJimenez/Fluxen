import { describe, expect, it } from 'vitest';
import { convertTimestampInput } from './timestamp-converter.logic';
describe('timestamp-converter logic', () => {
  it('converts Unix epoch seconds to ISO 8601', () => {
    expect(convertTimestampInput('1704067200').iso).toBe('2024-01-01T00:00:00.000Z');
  });
});