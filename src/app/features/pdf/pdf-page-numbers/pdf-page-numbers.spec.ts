import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { addPdfPageNumbers, formatPageNumber } from './pdf-page-numbers.logic';

describe('pdf-page-numbers logic', () => {
  it('formats page labels and stamps every page', async () => {
    expect(formatPageNumber(2, 5, 'of-total')).toBe('2 / 5');
    const doc = await PDFDocument.create();
    doc.addPage([400, 600]);
    doc.addPage([400, 600]);
    const file = new File([new Uint8Array(await doc.save())], 'thesis.pdf');

    const { blob, pageCount } = await addPdfPageNumbers(file, 'of-total', 'bottom-center', 1);
    expect(pageCount).toBe(2);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).node.Contents()).toBeTruthy();
  });
});
