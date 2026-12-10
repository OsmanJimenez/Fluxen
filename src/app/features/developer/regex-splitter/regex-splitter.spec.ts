import { describe, expect, it } from 'vitest';
import { splitByRegex } from './regex-splitter.logic';
describe('regex-splitter logic', () => {
  it('splits text by regular expression delimiter', () => {
    expect(splitByRegex('a, b; c', '[,;\\s]+').parts).toEqual(['a', 'b', 'c']);
  });
});