import { describe, expect, it } from 'vitest';
import { toUnicodeEscapes, fromUnicodeEscapes } from './unicode-converter.logic';
describe('unicode-converter logic', () => {
  it('round-trips encode and decode accurately', () => {
    const enc = toUnicodeEscapes("€");
    expect(enc).toBe("\\u20ac");
    expect(fromUnicodeEscapes(enc)).toBe("€");
  });
});