import { describe, expect, it } from 'vitest';
import { toSmallCapsUnicode } from './small-caps-text.logic';
describe('small-caps-text logic', () => {
  it('converts lowercase ASCII letters to Unicode Small Caps', () => {
    expect(toSmallCapsUnicode('Hello')).toBe('Hᴇʟʟᴏ');
  });
});
