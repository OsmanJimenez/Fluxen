import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { runPdfStudioPipeline } from './pdf-studio.logic';

describe('pdf-studio logic', () => {
  it('executes rotation, watermark, numbering, and metadata stripping in one pass', async () => {
    const doc = await PDFDocument.create();
    doc.setAuthor('Secret Author');
    doc.addPage([595, 842]);
    const file = new File([new Uint8Array(await doc.save())], 'suite.pdf');

    const res = await runPdfStudioPipeline(file, {
      rotateDegrees: 90,
      watermarkText: 'DRAFT',
      addPageNumbers: true,
      stripMetadata: true,
    });
    expect(res.appliedSteps).toHaveLength(4);
    const loaded = await PDFDocument.load(new Uint8Array(await res.blob.arrayBuffer()));
    expect(loaded.getPage(0).getRotation().angle).toBe(90);
    expect(loaded.getAuthor()).toBe('');
  });
});
