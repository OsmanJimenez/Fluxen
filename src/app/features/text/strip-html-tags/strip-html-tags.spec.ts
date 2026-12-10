import { describe, expect, it } from 'vitest';
import { stripHtmlToPlainText } from './strip-html-tags.logic';
describe('strip-html-tags logic', () => {
  it('strips HTML tags, scripts, styles, and decodes common entities', () => {
    expect(stripHtmlToPlainText('<h1>Hi</h1><script>x()</script><p>A &amp; B</p>')).toBe('Hi\nA & B');
  });
});
