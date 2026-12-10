import { describe, expect, it } from 'vitest';
import { textToCodePoints, codePointsToText } from './code-point-converter.logic';
describe('code-point-converter logic', () => {
  it('round-trips encode and decode accurately', () => {
    const enc = textToCodePoints("A€");
    expect(enc).toBe("U+0041 U+20AC");
    expect(codePointsToText(enc)).toBe("A€");
  });
});