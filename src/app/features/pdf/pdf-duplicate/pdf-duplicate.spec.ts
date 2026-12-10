import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { duplicatePdfPages } from './pdf-duplicate.logic';

describe('pdf-duplicate logic', () => {
  it('inserts N copies immediately after each selected page', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([100, 300]);
    doc.addPage([200, 300]);
    const file = new File([new Uint8Array(await doc.save())], 'form.pdf');

    const { blob, totalPages } = await duplicatePdfPages(file, '1', 2);
    expect(totalPages).toBe(4);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPages().map((p) => p.getWidth())).toEqual([100, 100, 100, 200]);
  });
});
