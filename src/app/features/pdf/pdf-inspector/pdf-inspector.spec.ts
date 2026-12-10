import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { readPdfMetadata, writePdfMetadata } from './pdf-inspector.logic';

describe('pdf-inspector logic', () => {
  it('reads and updates PDF Info metadata fields', async () => {
    const doc = await PDFDocument.create();
    doc.setTitle('Original');
    doc.addPage([400, 500]);
    const file = new File([new Uint8Array(await doc.save())], 'info.pdf');

    const before = await readPdfMetadata(file);
    expect(before.title).toBe('Original');

    const updatedBlob = await writePdfMetadata(file, {
      title: 'Actualizado',
      author: 'Osman',
      subject: 'Reporte',
      keywords: 'pdf, fluxen',
      creator: 'Fluxen',
      producer: 'Fluxen',
    });
    const after = await readPdfMetadata(new File([updatedBlob], 'out.pdf'));
    expect(after.title).toBe('Actualizado');
    expect(after.author).toBe('Osman');
  });
});
