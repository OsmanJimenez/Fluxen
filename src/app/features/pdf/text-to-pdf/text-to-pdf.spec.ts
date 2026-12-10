import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { convertPlainTextToPdf } from './text-to-pdf.logic';

describe('text-to-pdf logic', () => {
  it('paginates long plain text into multiple valid PDF pages', async () => {
    const longText = Array.from({ length: 120 }, (_, i) => `Linea numero ${i + 1} con contenido de prueba.`).join('\n');
    const { blob, pageCount } = await convertPlainTextToPdf(longText, { paperId: 'A4', fontSize: 12, marginPt: 48 });
    expect(pageCount).toBeGreaterThan(1);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPageCount()).toBe(pageCount);
  });
});
