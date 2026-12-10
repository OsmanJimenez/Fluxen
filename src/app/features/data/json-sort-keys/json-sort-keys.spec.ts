import { describe, expect, it } from 'vitest';
import { sortJsonKeys } from './json-sort-keys.logic';

describe('json-sort-keys logic', () => {
  it('recursively sorts object keys alphabetically at every depth', () => {
    const out = sortJsonKeys('{"z":1,"a":{"d":4,"b":2}}', false);
    expect(Object.keys(JSON.parse(out))).toEqual(['a', 'z']);
    expect(Object.keys(JSON.parse(out).a)).toEqual(['b', 'd']);
  });
});
