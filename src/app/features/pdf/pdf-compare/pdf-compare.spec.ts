import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { compareTwoPdfs } from './pdf-compare.logic';

describe('pdf-compare logic', () => {
  it('detects page count and dimension differences between two PDFs', async () => {
    const a = await PDFDocument.create();
    a.addPage([400, 600]);
    const b = await PDFDocument.create();
    b.addPage([400, 600]);
    b.addPage([500, 700]);

    const rep = await compareTwoPdfs(
      new File([new Uint8Array(await a.save())], 'a.pdf'),
      new File([new Uint8Array(await b.save())], 'b.pdf'),
    );
    expect(rep.identicalStructure).toBe(false);
    expect(rep.rows[0].status).toBe('Igual');
    expect(rep.rows[1].status).toBe('Solo en B');
  });
});
