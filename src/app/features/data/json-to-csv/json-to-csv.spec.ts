import { describe, expect, it } from 'vitest';
import { convertJsonArrayToCsv } from './json-to-csv.logic';

describe('json-to-csv logic', () => {
  it('collects union of keys across objects and emits RFC 4180 CSV', () => {
    const csv = convertJsonArrayToCsv('[{"a":1},{"a":2,"b":"hi, there"}]');
    expect(csv).toBe('a,b\n1,\n2,"hi, there"');
  });
});
