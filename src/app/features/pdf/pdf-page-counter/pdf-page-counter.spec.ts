import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { countPdfPagesAndSizes } from './pdf-page-counter.logic';

describe('pdf-page-counter logic', () => {
  it('counts pages, detects A4/Letter sizes, and distinguishes portrait vs landscape', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([595.28, 841.89]); // A4 portrait
    doc.addPage([841.89, 595.28]); // A4 landscape
    doc.addPage([612, 792]); // Letter portrait
    const file = new File([new Uint8Array(await doc.save())], 'mixed.pdf');

    const rep = await countPdfPagesAndSizes(file);
    expect(rep.totalPages).toBe(3);
    expect(rep.portraitCount).toBe(2);
    expect(rep.landscapeCount).toBe(1);
    expect(rep.sizeDistribution.find((s) => s.label === 'A4')?.count).toBe(2);
  });
});
