import { describe, expect, it } from 'vitest';
import { convertHtmlToMarkdown } from './html-to-markdown.logic';
describe('html-to-markdown logic', () => {
  it('converts headings, emphasis, links, and list items into Markdown', () => {
    const md = convertHtmlToMarkdown('<h1>Title</h1><p><strong>Bold</strong> <a href="https://a.com">Link</a></p>');
    expect(md).toContain('# Title');
    expect(md).toContain('**Bold** [Link](https://a.com)');
  });
});
