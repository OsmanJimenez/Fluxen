import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { resolveHeaderFooterTokens, stampHeaderAndFooter } from './pdf-header-footer.logic';

describe('pdf-header-footer logic', () => {
  it('resolves template tokens and stamps header and footer onto PDF pages', async () => {
    expect(resolveHeaderFooterTokens('{filename} ({page}/{pages})', 2, 5, 'doc.pdf', '2026-04-01')).toBe('doc.pdf (2/5)');
    const doc = await PDFDocument.create();
    doc.addPage([400, 600]);
    const file = new File([new Uint8Array(await doc.save())], 'doc.pdf');
    const { blob, pageCount } = await stampHeaderAndFooter(file, '{filename}', '{page}/{pages}');
    expect(pageCount).toBe(1);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).node.Contents()).toBeTruthy();
  });
});
