import { describe, expect, it } from 'vitest';
import { encodeHtml } from './html-entities.logic';
describe('html-entities logic', () => {
  it('transforms input accurately', () => {
    expect(encodeHtml("<b>&</b>")).toBe("&lt;b&gt;&amp;&lt;/b&gt;");
  });
});