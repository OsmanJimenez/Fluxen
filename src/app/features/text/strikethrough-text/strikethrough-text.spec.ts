import { describe, expect, it } from 'vitest';
import { toStrikethroughUnicode } from './strikethrough-text.logic';
describe('strikethrough-text logic', () => {
  it('appends combining long stroke overlay U+0336 to non-space chars', () => {
    expect(toStrikethroughUnicode('ab')).toBe('a\u0336b\u0336');
  });
});
