import { describe, expect, it } from 'vitest';
import { compareJsonStrings } from './json-diff.logic';

describe('json-diff logic', () => {
  it('ignores object key order and reports added, removed, and changed paths', () => {
    expect(compareJsonStrings('{"a":1,"b":2}', '{"b":2,"a":1}')).toEqual([]);
    const diffs = compareJsonStrings('{"a":1,"old":true}', '{"a":2,"added":3}');
    expect(diffs.map((d) => `${d.path}:${d.kind}`)).toEqual(['$.a:changed', '$.added:added', '$.old:removed']);
  });
});
