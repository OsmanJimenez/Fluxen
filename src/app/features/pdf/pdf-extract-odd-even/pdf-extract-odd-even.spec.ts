import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { extractOddOrEvenPages } from './pdf-extract-odd-even.logic';

describe('pdf-extract-odd-even logic', () => {
  it('extracts odd and even pages accurately from a 5-page PDF', async () => {
    const doc = await PDFDocument.create();
    for (let i = 1; i <= 5; i++) doc.addPage([100 * i, 400]);
    const file = new File([new Uint8Array(await doc.save())], 'scan.pdf');

    const odd = await extractOddOrEvenPages(file, 'odd');
    const oddDoc = await PDFDocument.load(new Uint8Array(await odd.blob.arrayBuffer()));
    expect(oddDoc.getPages().map((p) => p.getWidth())).toEqual([100, 300, 500]);

    const even = await extractOddOrEvenPages(file, 'even');
    const evenDoc = await PDFDocument.load(new Uint8Array(await even.blob.arrayBuffer()));
    expect(evenDoc.getPages().map((p) => p.getWidth())).toEqual([200, 400]);
  });
});
