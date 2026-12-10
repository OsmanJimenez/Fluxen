import { describe, expect, it } from 'vitest';
import { textToOctal, octalToText } from './octal-converter.logic';
describe('octal-converter logic', () => {
  it('round-trips encode and decode accurately', () => {
    const enc = textToOctal("A");
    expect(enc).toBe("101");
    expect(octalToText(enc)).toBe("A");
  });
});