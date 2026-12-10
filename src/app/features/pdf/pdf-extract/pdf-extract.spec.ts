import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { extractPdfPages } from './pdf-extract.logic';

describe('pdf-extract logic', () => {
  it('extracts exact requested page ranges preserving individual page dimensions', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([200, 300]);
    doc.addPage([300, 300]);
    doc.addPage([400, 300]);
    doc.addPage([500, 300]);
    const file = new File([new Uint8Array(await doc.save())], 'book.pdf');

    const { blob, extractedCount } = await extractPdfPages(file, '2, 4');
    expect(extractedCount).toBe(2);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).getWidth()).toBe(300);
    expect(loaded.getPage(1).getWidth()).toBe(500);
  });
});
