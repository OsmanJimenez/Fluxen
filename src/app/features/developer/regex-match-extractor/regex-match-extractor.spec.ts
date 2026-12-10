import { describe, expect, it } from 'vitest';
import { extractRegexMatches } from './regex-match-extractor.logic';
describe('regex-match-extractor logic', () => {
  it('extracts capture group 1 or full match', () => {
    expect(extractRegexMatches('#a #b', '#(\\w+)', 'g').matches).toEqual(['a', 'b']);
  });
});