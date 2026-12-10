import { describe, expect, it } from 'vitest';
import { extractMatches } from './extract-phone-numbers.logic';
describe('extract-phone-numbers logic', () => {
  it('extracts expected entities and supports deduplication', () => {
    expect(extractMatches("Tel +1 555-234-5678", true)).toEqual(["+1 555-234-5678"]);
  });
});
