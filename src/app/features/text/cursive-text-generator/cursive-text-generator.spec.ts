import { describe, expect, it } from 'vitest';
import { toCursiveUnicode } from './cursive-text-generator.logic';
describe('cursive-text-generator logic', () => {
  it('maps ASCII letters to Mathematical Bold Script Unicode', () => {
    expect(toCursiveUnicode('Ab')).toBe('𝓐𝓫');
  });
});
