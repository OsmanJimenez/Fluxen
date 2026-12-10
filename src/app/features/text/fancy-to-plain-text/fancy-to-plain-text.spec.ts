import { describe, expect, it } from 'vitest';
import { convertFancyToPlain } from './fancy-to-plain-text.logic';
describe('fancy-to-plain-text logic', () => {
  it('normalizes mathematical bold, circled, small caps, and strikethrough back to plain ASCII', () => {
    expect(convertFancyToPlain('𝐅𝐥𝐮𝐱𝐞𝐧 Ⓐⓑ a\u0336')).toBe('Fluxen Ab a');
  });
});
