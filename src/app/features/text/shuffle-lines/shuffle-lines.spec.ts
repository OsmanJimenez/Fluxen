import { describe, expect, it } from 'vitest';
import { shuffleTextLines } from './shuffle-lines.logic';
describe('shuffle-lines logic', () => {
  it('preserves exact multiset of lines after CSPRNG Fisher-Yates shuffle', () => {
    const out = shuffleTextLines('a\nb\nc\nd').split('\n');
    expect(out.sort()).toEqual(['a', 'b', 'c', 'd']);
  });
});
