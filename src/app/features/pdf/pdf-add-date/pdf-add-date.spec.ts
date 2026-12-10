import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { stampDateOnPdf } from './pdf-add-date.logic';

describe('pdf-add-date logic', () => {
  it('stamps date onto every page creating non-empty PDF content', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([400, 600]);
    doc.addPage([400, 600]);
    const file = new File([new Uint8Array(await doc.save())], 'contract.pdf');

    const { blob, pageCount } = await stampDateOnPdf(file, '2026-04-01', 'top-right', 11);
    expect(pageCount).toBe(2);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).node.Contents()).toBeTruthy();
    expect(loaded.getPage(1).node.Contents()).toBeTruthy();
  });
});
