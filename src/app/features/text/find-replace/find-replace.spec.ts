import { describe, expect, it } from 'vitest';
import { applyFindAndReplace } from './find-replace.logic';
describe('find-replace logic', () => {
  it('replaces plain and regex patterns accurately counting matches', () => {
    expect(applyFindAndReplace('foo Foo', 'foo', 'bar', false, false)).toEqual({ output: 'bar bar', matchCount: 2 });
    expect(applyFindAndReplace('a1 b22', '\\d+', '#', true, true)).toEqual({ output: 'a# b#', matchCount: 2 });
  });
});
