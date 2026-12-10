import { describe, expect, it } from 'vitest';
import { buildJsonTreeRows } from './json-viewer.logic';

describe('json-viewer logic', () => {
  it('builds indented tree nodes with exact paths and types', () => {
    const rows = buildJsonTreeRows('{"a":[10]}');
    expect(rows.map((r) => r.path)).toEqual(['$', '$.a', '$.a[0]']);
    expect(rows[2].type).toBe('number');
  });
});
