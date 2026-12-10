import { describe, expect, it } from 'vitest';
import { toUpsideDownUnicode } from './upside-down-text.logic';
describe('upside-down-text logic', () => {
  it('reverses string and maps characters to upside-down Unicode glyphs', () => {
    expect(toUpsideDownUnicode('hello!')).toBe('¡ollǝɥ');
  });
});
