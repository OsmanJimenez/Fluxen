import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { listZipEntries } from '../../../infrastructure/archives/zip-reader';
import { splitPdfByChunkSize } from './pdf-split.logic';

describe('pdf-split logic', () => {
  it('splits a 5-page PDF into 3 chunks (2+2+1) packaged inside a ZIP', async () => {
    const doc = await PDFDocument.create();
    for (let i = 0; i < 5; i++) doc.addPage([400, 500]);
    const file = new File([new Uint8Array(await doc.save())], 'manual.pdf', { type: 'application/pdf' });

    const { zipBlob, partCount, sourcePages } = await splitPdfByChunkSize(file, 2);
    expect(sourcePages).toBe(5);
    expect(partCount).toBe(3);
    const entries = await listZipEntries(new File([zipBlob], 'out.zip'));
    expect(entries.map((e) => e.filename)).toEqual(['manual-p1-2.pdf', 'manual-p3-4.pdf', 'manual-p5-5.pdf']);
  });
});
