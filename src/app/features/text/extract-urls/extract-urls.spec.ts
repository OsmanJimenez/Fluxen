import { describe, expect, it } from 'vitest';
import { extractMatches } from './extract-urls.logic';
describe('extract-urls logic', () => {
  it('extracts expected entities and supports deduplication', () => {
    expect(extractMatches("Ver https://a.com/x y http://b.org.", true)).toEqual(["https://a.com/x","http://b.org"]);
  });
});
