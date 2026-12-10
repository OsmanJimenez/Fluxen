import { describe, expect, it } from 'vitest';
import { extractMatches } from './extract-mentions.logic';
describe('extract-mentions logic', () => {
  it('extracts expected entities and supports deduplication', () => {
    expect(extractMatches("cc @ana y @luis.dev", true)).toEqual(["@ana","@luis.dev"]);
  });
});
