import { describe, expect, it } from 'vitest';
import { textToBinary, binaryToText } from './binary-converter.logic';
describe('binary-converter logic', () => {
  it('round-trips encode and decode accurately', () => {
    const enc = textToBinary("A");
    expect(enc).toBe("01000001");
    expect(binaryToText(enc)).toBe("A");
  });
});