import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { rotatePdfPages } from './pdf-rotate.logic';

describe('pdf-rotate logic', () => {
  it('rotates only selected pages by exact angle while leaving others unchanged', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([400, 600]);
    doc.addPage([400, 600]);
    const file = new File([new Uint8Array(await doc.save())], 'scan.pdf');

    const { blob, rotatedCount } = await rotatePdfPages(file, 90, '2');
    expect(rotatedCount).toBe(1);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).getRotation().angle).toBe(0);
    expect(loaded.getPage(1).getRotation().angle).toBe(90);
  });
});
