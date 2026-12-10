import { describe, expect, it } from 'vitest';
import { findDuplicateWords } from './duplicate-word-finder.logic';
describe('duplicate-word-finder logic', () => {
  it('detects accidental consecutive doubles and counts overused words', () => {
    const r = findDuplicateWords('the the cat saw the cat');
    expect(r.consecutiveDoubles).toEqual(['the the']);
    expect(r.overused[0]).toEqual({ word: 'the', count: 3 });
  });
});
