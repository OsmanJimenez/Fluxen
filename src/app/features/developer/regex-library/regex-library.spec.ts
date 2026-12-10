import { describe, expect, it } from 'vitest';
import { REGEX_PATTERNS } from './regex-library.logic';
describe('regex-library logic', () => {
  it('all bundled regex patterns compile and match their own sample', () => {
    for (const p of REGEX_PATTERNS) {
      expect(new RegExp(p.pattern).test(p.sample)).toBe(true);
    }
  });
});