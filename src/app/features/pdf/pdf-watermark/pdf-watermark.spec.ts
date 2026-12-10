import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { applyPdfTextWatermark } from './pdf-watermark.logic';

describe('pdf-watermark logic', () => {
  it('stamps rotated text watermark onto every page', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([595, 842]);
    const file = new File([new Uint8Array(await doc.save())], 'draft.pdf');
    const { blob, pageCount } = await applyPdfTextWatermark(file, { text: 'BORRADOR', fontSize: 48, opacity: 0.3, angleDeg: 45 });
    expect(pageCount).toBe(1);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).node.Contents()).toBeTruthy();
  });
});
