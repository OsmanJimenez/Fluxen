import { describe, expect, it } from 'vitest';
import { sortTextLines } from './sort-lines.logic';
describe('sort-lines logic', () => {
  it('supports natural alphabetical and length sorting', () => {
    expect(sortTextLines('item 10\nitem 2', 'alpha-asc')).toBe('item 2\nitem 10');
    expect(sortTextLines('aaa\nb\ncc', 'length-asc')).toBe('b\ncc\naaa');
  });
});
