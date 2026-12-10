import { describe, expect, it } from 'vitest';
import { escapeRegexLiteral } from './regex-escape.logic';
describe('regex-escape logic', () => {
  it('escapes all RegExp metacharacters', () => {
    expect(escapeRegexLiteral('a.b+c?')).toBe('a\\.b\\+c\\?');
  });
});