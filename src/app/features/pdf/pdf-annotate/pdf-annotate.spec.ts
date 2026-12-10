import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { applyPdfAnnotations } from './pdf-annotate.logic';

describe('pdf-annotate logic', () => {
  it('draws highlight and comment boxes onto target pages', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([595, 842]);
    const file = new File([new Uint8Array(await doc.save())], 'review.pdf');
    const { blob, appliedCount } = await applyPdfAnnotations(file, [
      { pageNumber: 1, kind: 'highlight', text: '', x: 50, y: 700, width: 200, height: 18 },
      { pageNumber: 1, kind: 'comment', text: 'Aprobado', x: 50, y: 640, width: 160, height: 28 },
    ]);
    expect(appliedCount).toBe(2);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).node.Contents()).toBeTruthy();
  });
});
