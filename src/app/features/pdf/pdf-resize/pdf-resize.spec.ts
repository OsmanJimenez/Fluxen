import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { resizePdfToPaper } from './pdf-resize.logic';

describe('pdf-resize logic', () => {
  it('scales pages cleanly to target Letter dimensions (612x792 pt)', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([400, 400]);
    const file = new File([new Uint8Array(await doc.save())], 'square.pdf');

    const { blob, width, height } = await resizePdfToPaper(file, 'Letter');
    expect(width).toBe(612);
    expect(height).toBe(792);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).getWidth()).toBeCloseTo(612, 1);
    expect(loaded.getPage(0).getHeight()).toBeCloseTo(792, 1);
  });
});
