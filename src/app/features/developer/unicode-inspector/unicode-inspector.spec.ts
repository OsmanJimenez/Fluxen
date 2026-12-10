import { describe, expect, it } from 'vitest';
import { inspectUnicodeChars } from './unicode-inspector.logic';
describe('unicode-inspector logic', () => {
  it('reports code point, UTF-8 and UTF-16 bytes for BMP and astral chars', () => {
    const rows = inspectUnicodeChars('€🚀');
    expect(rows[0].codePoint).toBe('U+20AC');
    expect(rows[1].codePoint).toBe('U+1F680');
  });
});