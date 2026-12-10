import { describe, expect, it } from 'vitest';
import { findRepeatedPhrases } from './repeated-phrase-finder.logic';
describe('repeated-phrase-finder logic', () => {
  it('finds repeated n-gram phrases ordered by frequency', () => {
    const res = findRepeatedPhrases('in the browser we run fast in the browser today', 3);
    expect(res[0]).toEqual({ phrase: 'in the browser', count: 2 });
  });
});
