import { describe, expect, it } from 'vitest';
import { countLinesDetailed } from './line-counter.logic';
describe('line-counter logic', () => {
  it('counts total, non-empty, blank lines and longest line length', () => {
    expect(countLinesDetailed('a\n\nabcde')).toEqual({ totalLines: 3, nonEmptyLines: 2, blankLines: 1, longestLineLength: 5 });
  });
});
