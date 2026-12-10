import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { deletePdfPages } from './pdf-delete-pages.logic';

describe('pdf-delete-pages logic', () => {
  it('removes specified pages and preserves remaining pages', async () => {
    const doc = await PDFDocument.create();
    for (let i = 1; i <= 4; i++) doc.addPage([100 * i, 400]);
    const file = new File([new Uint8Array(await doc.save())], 'doc.pdf');

    const { blob, remainingPages, removedCount } = await deletePdfPages(file, '2-3');
    expect(removedCount).toBe(2);
    expect(remainingPages).toBe(2);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPages().map((p) => p.getWidth())).toEqual([100, 400]);
  });
});
