import { describe, expect, it } from 'vitest';
import { generateRandomStrings } from './random-string.logic';
describe('random-string logic', () => {
  it('draws characters strictly from the given charset', () => {
    const s = generateRandomStrings(20, 1, 'AB')[0];
    expect(s).toMatch(/^[AB]{20}$/);
  });
});