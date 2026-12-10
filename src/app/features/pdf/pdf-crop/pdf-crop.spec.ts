import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { cropPdfMargins } from './pdf-crop.logic';

describe('pdf-crop logic', () => {
  it('updates CropBox and MediaBox by exact point insets', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([600, 800]);
    const file = new File([new Uint8Array(await doc.save())], 'margins.pdf');

    const { blob } = await cropPdfMargins(file, { top: 50, right: 40, bottom: 30, left: 20 });
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    const box = loaded.getPage(0).getCropBox();
    expect(box.x).toBe(20);
    expect(box.y).toBe(30);
    expect(box.width).toBe(540);
    expect(box.height).toBe(720);
  });
});
