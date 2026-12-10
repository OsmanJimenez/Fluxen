import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { addPdfMargins } from './pdf-margins.logic';

describe('pdf-margins logic', () => {
  it('expands each page by exact top/right/bottom/left padding in points', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([400, 500]);
    const file = new File([new Uint8Array(await doc.save())], 'notes.pdf');

    const { blob } = await addPdfMargins(file, { top: 20, right: 30, bottom: 40, left: 50 });
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).getWidth()).toBe(480);
    expect(loaded.getPage(0).getHeight()).toBe(560);
  });
});
