import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { reversePdfPages } from './pdf-reverse.logic';

describe('pdf-reverse logic', () => {
  it('reverses exact page order', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([100, 300]);
    doc.addPage([200, 300]);
    doc.addPage([300, 300]);
    const file = new File([new Uint8Array(await doc.save())], 'scan.pdf');

    const { blob } = await reversePdfPages(file);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPages().map((p) => p.getWidth())).toEqual([300, 200, 100]);
  });
});
