import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { imposePdfNUp } from './pdf-n-up.logic';

describe('pdf-n-up logic', () => {
  it('imposes 9 source pages onto 3 sheets in 4-up mode', async () => {
    const doc = await PDFDocument.create();
    for (let i = 0; i < 9; i++) doc.addPage([400, 600]);
    const file = new File([new Uint8Array(await doc.save())], 'handout.pdf');

    const { blob, outputSheets, sourcePages } = await imposePdfNUp(file, 4);
    expect(sourcePages).toBe(9);
    expect(outputSheets).toBe(3);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPageCount()).toBe(3);
  });
});
