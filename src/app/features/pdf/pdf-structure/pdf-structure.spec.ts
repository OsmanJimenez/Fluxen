import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { inspectPdfFullStructure } from './pdf-structure.logic';

describe('pdf-structure logic', () => {
  it('returns comprehensive structural JSON report for a PDF', async () => {
    const doc = await PDFDocument.create();
    doc.setTitle('Informe');
    doc.addPage([595, 842]);
    const file = new File([new Uint8Array(await doc.save())], 'struct.pdf');

    const rep = await inspectPdfFullStructure(file);
    expect(rep.pageCount).toBe(1);
    expect(rep.title).toBe('Informe');
    expect(JSON.parse(rep.jsonReport).pageCount).toBe(1);
  });
});
