import { describe, expect, it } from 'vitest';
import { countCharactersDetailed } from './character-counter.logic';
describe('character-counter logic', () => {
  it('counts Unicode codepoints with/without spaces and exact UTF-8 byte length', () => {
    const r = countCharactersDetailed('a 🚀');
    expect(r.withSpaces).toBe(3);
    expect(r.withoutSpaces).toBe(2);
    expect(r.utf8Bytes).toBe(6);
  });
});
