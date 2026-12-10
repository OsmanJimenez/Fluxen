import { describe, expect, it } from 'vitest';
import { textToAsciiCodes, asciiCodesToText } from './ascii-converter.logic';
describe('ascii-converter logic', () => {
  it('round-trips encode and decode accurately', () => {
    const enc = textToAsciiCodes("ABC");
    expect(enc).toBe("65 66 67");
    expect(asciiCodesToText(enc)).toBe("ABC");
  });
});