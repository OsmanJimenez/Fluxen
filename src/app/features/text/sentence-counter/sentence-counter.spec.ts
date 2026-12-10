import { describe, expect, it } from 'vitest';
import { countSentencesDetailed } from './sentence-counter.logic';
describe('sentence-counter logic', () => {
  it('counts sentences split by terminal punctuation and computes average words', () => {
    const r = countSentencesDetailed('One two. Three four five! Six?');
    expect(r.sentences).toBe(3);
    expect(r.avgWordsPerSentence).toBe(2);
  });
});
