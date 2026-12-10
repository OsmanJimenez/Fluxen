import { describe, expect, it } from 'vitest';
import { decodeHtml } from './html-decode.logic';
describe('html-decode logic', () => {
  it('transforms input accurately', () => {
    expect(decodeHtml("&lt;b&gt;A &amp; B&lt;/b&gt;")).toBe("<b>A & B</b>");
  });
});