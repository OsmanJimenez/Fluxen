import { describe, expect, it } from 'vitest';
import { toItalicUnicode } from './italic-text-generator.logic';
describe('italic-text-generator logic', () => {
  it('maps ASCII letters to Sans-Serif Italic Unicode', () => {
    expect(toItalicUnicode('Hi')).toBe('𝘏𝘪');
  });
});
