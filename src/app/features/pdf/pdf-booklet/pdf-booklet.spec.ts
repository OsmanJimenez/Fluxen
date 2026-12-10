import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { computeSaddleStitchPairs, createPdfBooklet } from './pdf-booklet.logic';

describe('pdf-booklet logic', () => {
  it('computes saddle-stitch pairs for 4 pages as [4,1] and [2,3] and generates landscape booklet', async () => {
    expect(computeSaddleStitchPairs(4)).toEqual([[3, 0], [1, 2]]);
    const doc = await PDFDocument.create();
    for (let i = 0; i < 6; i++) doc.addPage([400, 600]);
    const file = new File([new Uint8Array(await doc.save())], 'zine.pdf');

    const { blob, sheetCount, paddedPages } = await createPdfBooklet(file);
    expect(paddedPages).toBe(8);
    expect(sheetCount).toBe(4);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).getWidth()).toBeGreaterThan(loaded.getPage(0).getHeight());
  });
});
