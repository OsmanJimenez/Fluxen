import { describe, expect, it } from 'vitest';
import { testRegex } from './regex-tester.logic';
describe('regex-tester logic', () => {
  it('returns indices and capture groups for all matches', () => {
    const r = testRegex('(\\w+)@(\\w+)', 'g', 'a@b c@d');
    expect(r.matches.length).toBe(2);
    expect(r.matches[0].groups).toEqual(['a', 'b']);
  });
});