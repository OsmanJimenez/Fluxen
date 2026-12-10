import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { reorderPdfPages } from './pdf-reorder.logic';

describe('pdf-reorder logic', () => {
  it('reorders pages according to explicit sequence', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([100, 300]);
    doc.addPage([200, 300]);
    doc.addPage([300, 300]);
    const file = new File([new Uint8Array(await doc.save())], 'slides.pdf');

    const { blob } = await reorderPdfPages(file, '3, 1, 2');
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPages().map((p) => p.getWidth())).toEqual([300, 100, 200]);
  });
});
