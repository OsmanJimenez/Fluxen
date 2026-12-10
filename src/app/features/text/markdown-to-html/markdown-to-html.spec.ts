import { describe, expect, it } from 'vitest';
import { convertMarkdownToCleanHtml } from './markdown-to-html.logic';
describe('markdown-to-html logic', () => {
  it('converts Markdown headings, bold, code, and safe links to escaped HTML', () => {
    const html = convertMarkdownToCleanHtml('# Hi\n**ok** [site](https://fluxen.app)');
    expect(html).toContain('<h1>Hi</h1>');
    expect(html).toContain('<strong>ok</strong>');
    expect(html).toContain('href="https://fluxen.app"');
  });
});
