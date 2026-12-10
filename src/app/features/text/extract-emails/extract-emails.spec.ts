import { describe, expect, it } from 'vitest';
import { extractMatches } from './extract-emails.logic';
describe('extract-emails logic', () => {
  it('extracts expected entities and supports deduplication', () => {
    expect(extractMatches("a@b.com y c@d.org y a@b.com", true)).toEqual(["a@b.com","c@d.org"]);
  });
});
