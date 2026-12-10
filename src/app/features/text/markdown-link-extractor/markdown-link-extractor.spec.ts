import { describe, expect, it } from 'vitest';
import { extractMarkdownLinks } from './markdown-link-extractor.logic';
describe('markdown-link-extractor logic', () => {
  it('extracts both Markdown links and images with labels and URLs', () => {
    const out = extractMarkdownLinks('[Docs](https://a.com) ![Pic](https://b.com/i.png)');
    expect(out).toContain('[LINK] Docs -> https://a.com');
    expect(out).toContain('[IMG] Pic -> https://b.com/i.png');
  });
});
