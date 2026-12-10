import { describe, expect, it } from 'vitest';
import { unescapeJsonString } from './json-unescape.logic';

describe('json-unescape logic', () => {
  it('unescapes JSON string literals with or without surrounding quotes', () => {
    expect(unescapeJsonString('"a \\"b\\"\\nc"')).toBe('a "b"\nc');
    expect(unescapeJsonString('hello\\tworld')).toBe('hello\tworld');
  });
});
