import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { inspectPdfPageDimensions } from './pdf-page-dimensions.logic';

describe('pdf-page-dimensions logic', () => {
  it('computes exact pt and mm dimensions and paper name per page', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([595.28, 841.89]);
    const file = new File([new Uint8Array(await doc.save())], 'a4.pdf');
    const rows = await inspectPdfPageDimensions(file);
    expect(rows[0].paperName).toBe('A4');
    expect(rows[0].widthMm).toBe(210);
    expect(rows[0].heightMm).toBe(297);
  });
});
