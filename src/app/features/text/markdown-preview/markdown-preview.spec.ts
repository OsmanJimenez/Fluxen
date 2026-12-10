import { describe, expect, it } from 'vitest';
import { renderSafeMarkdown } from './markdown-preview.logic';
describe('markdown-preview logic', () => {
  it('renders headings and emphasis safely while escaping raw script tags', () => {
    const out = renderSafeMarkdown('# Ok\n<script>x</script> **bold**');
    expect(out).toContain('<h1>Ok</h1>');
    expect(out).not.toContain('<script>');
    expect(out).toContain('<strong>bold</strong>');
  });
});
