import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { placeSignatureOnPdf } from './pdf-sign.logic';

describe('pdf-sign logic', () => {
  it('stamps typed signature onto target page of PDF', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([595, 842]);
    const file = new File([new Uint8Array(await doc.save())], 'agreement.pdf');

    const { blob, signedPage } = await placeSignatureOnPdf(file, {
      pageNumber: 1,
      typedSignature: 'Fluxen Signer',
      x: 350,
      y: 80,
      width: 160,
    });
    expect(signedPage).toBe(1);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPage(0).node.Contents()).toBeTruthy();
  });
});
