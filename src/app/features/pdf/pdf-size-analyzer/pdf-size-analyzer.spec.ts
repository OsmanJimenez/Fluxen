import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { analyzePdfSizeComposition } from './pdf-size-analyzer.logic';

describe('pdf-size-analyzer logic', () => {
  it('breaks down PDF byte size across images, fonts, streams, and overhead', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([595, 842]);
    const file = new File([new Uint8Array(await doc.save())], 'sample.pdf');
    const rep = await analyzePdfSizeComposition(file);
    expect(rep.pageCount).toBe(1);
    expect(rep.totalBytes).toBe(file.size);
    const sum = rep.categories.reduce((a, c) => a + c.bytes, 0);
    expect(sum).toBe(rep.totalBytes);
  });
});
