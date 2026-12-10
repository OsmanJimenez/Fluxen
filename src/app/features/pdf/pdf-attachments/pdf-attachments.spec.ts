import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { extractPdfAttachments } from './pdf-attachments.logic';

describe('pdf-attachments logic', () => {
  it('lists and extracts embedded file attachments from a PDF', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([400, 400]);
    await doc.attach(new TextEncoder().encode('nota adjunta'), 'nota.txt', { mimeType: 'text/plain' });
    const file = new File([new Uint8Array(await doc.save())], 'with-attach.pdf');

    const atts = await extractPdfAttachments(file);
    expect(atts).toHaveLength(1);
    expect(atts[0].name).toBe('nota.txt');
    expect(atts[0].byteSize).toBeGreaterThan(0);
  });
});
