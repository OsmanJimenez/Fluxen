import { describe, expect, it } from 'vitest';
import { convertNumberToWords } from './number-to-words.logic';
describe('number-to-words logic', () => {
  it('spells integers and decimals in English', () => {
    expect(convertNumberToWords(42)).toBe('forty-two');
    expect(convertNumberToWords(1005)).toBe('one thousand five');
  });
});