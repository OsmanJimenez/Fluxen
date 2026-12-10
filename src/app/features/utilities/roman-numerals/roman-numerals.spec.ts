import { describe, expect, it } from 'vitest';
import { toRoman, fromRoman } from './roman-numerals.logic';
describe('roman-numerals logic', () => {
  it('round-trips numbers between 1 and 3999', () => {
    expect(toRoman(1994)).toBe('MCMXCIV');
    expect(fromRoman('MCMXCIV')).toBe(1994);
    expect(fromRoman('IIII')).toBeNull();
  });
});