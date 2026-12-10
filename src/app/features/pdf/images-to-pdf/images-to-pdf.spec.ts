import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { buildPdfFromImages } from './images-to-pdf.logic';

// Minimal valid 1x1 PNG binary
const TINY_PNG = Uint8Array.from(
  atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='),
  (c) => c.charCodeAt(0),
);

describe('images-to-pdf logic', () => {
  it('embeds multiple PNG images into a multi-page A4 PDF', async () => {
    const f1 = new File([TINY_PNG], 'a.png', { type: 'image/png' });
    const f2 = new File([TINY_PNG], 'b.png', { type: 'image/png' });
    const { blob, pageCount } = await buildPdfFromImages([f1, f2], 'A4', 24);
    expect(pageCount).toBe(2);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPageCount()).toBe(2);
  });
});
