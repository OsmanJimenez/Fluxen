import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { convertMarkdownToPdf, renderMarkdownToHtml } from './markdown-to-pdf.logic';

describe('markdown-to-pdf logic', () => {
  it('renders headings/bullets to safe HTML and exports a valid PDF', async () => {
    const md = '# Titulo\n\n- Elemento **uno**\n- Elemento dos';
    const html = renderMarkdownToHtml(md);
    expect(html).toContain('<h1>Titulo</h1>');
    expect(html).toContain('<strong>uno</strong>');

    const { blob, pageCount } = await convertMarkdownToPdf(md);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPageCount()).toBe(pageCount);
  });
});
