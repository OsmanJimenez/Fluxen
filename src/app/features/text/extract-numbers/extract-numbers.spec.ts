import { describe, expect, it } from 'vitest';
import { extractMatches } from './extract-numbers.logic';
describe('extract-numbers logic', () => {
  it('extracts expected entities and supports deduplication', () => {
    expect(extractMatches("x=10, y=-3.5, z=42", true)).toEqual(["10","-3.5","42"]);
  });
});
