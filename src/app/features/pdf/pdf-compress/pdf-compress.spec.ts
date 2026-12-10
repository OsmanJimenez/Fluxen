import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { optimizePdfStructure } from './pdf-compress.logic';

describe('pdf-compress logic', () => {
  it('optimizes PDF with object streams and accurately reports real byte delta', async () => {
    const doc = await PDFDocument.create();
    doc.setTitle('Verbose Metadata '.repeat(20));
    doc.addPage([595, 842]);
    const raw = await doc.save({ useObjectStreams: false });
    const file = new File([new Uint8Array(raw)], 'verbose.pdf');

    const res = await optimizePdfStructure(file, true);
    expect(res.originalBytes).toBe(file.size);
    expect(res.outputBytes).toBe(res.blob.size);
    expect(res.outputBytes).toBeLessThan(res.originalBytes);
  });
});
