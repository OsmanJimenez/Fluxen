import { describe, expect, it } from 'vitest';
import { extractMatches } from './extract-hashtags.logic';
describe('extract-hashtags logic', () => {
  it('extracts expected entities and supports deduplication', () => {
    expect(extractMatches("Hola #Dev #Web #dev", true)).toEqual(["#Dev","#Web","#dev"]);
  });
});
