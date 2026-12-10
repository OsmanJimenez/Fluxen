import { describe, expect, it } from 'vitest';
import { escapeTextForJson } from './json-escape.logic';

describe('json-escape logic', () => {
  it('escapes quotes, backslashes, and newlines into a valid JSON string literal', () => {
    expect(escapeTextForJson('a "b"\nc', true)).toBe('"a \\"b\\"\\nc"');
    expect(escapeTextForJson('a\nb', false)).toBe('a\\nb');
  });
});
