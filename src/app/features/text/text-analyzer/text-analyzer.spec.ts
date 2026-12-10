import { describe, expect, it } from 'vitest';
import { analyzeFullText } from './text-analyzer.logic';
describe('text-analyzer logic', () => {
  it('computes full metrics and top frequent words', () => {
    const r = analyzeFullText('Fluxen hace magia. Fluxen es local.');
    expect(r.words).toBe(6);
    expect(r.sentences).toBe(2);
    expect(r.topWords[0]).toEqual({ word: 'fluxen', count: 2 });
  });
});
