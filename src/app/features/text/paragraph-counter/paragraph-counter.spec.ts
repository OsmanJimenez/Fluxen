import { describe, expect, it } from 'vitest';
import { countParagraphsDetailed } from './paragraph-counter.logic';
describe('paragraph-counter logic', () => {
  it('counts paragraphs separated by blank lines and average words per paragraph', () => {
    expect(countParagraphsDetailed('uno dos\n\ntres cuatro cinco seis')).toEqual({ paragraphs: 2, avgWordsPerParagraph: 3, maxParagraphWords: 4 });
  });
});
