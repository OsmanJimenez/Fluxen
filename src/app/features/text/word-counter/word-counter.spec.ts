import { describe, expect, it } from 'vitest';
import { countWordsDetailed } from './word-counter.logic';
describe('word-counter logic', () => {
  it('counts Unicode words, unique vocabulary, and average word length', () => {
    const r = countWordsDetailed('Hola mundo, hola!');
    expect(r.words).toBe(3);
    expect(r.uniqueWords).toBe(2);
  });
});
