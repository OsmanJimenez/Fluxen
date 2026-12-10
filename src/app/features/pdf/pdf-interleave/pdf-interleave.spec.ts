import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { interleaveFrontAndBackPdfs } from './pdf-interleave.logic';

describe('pdf-interleave logic', () => {
  it('interleaves front pages with reversed back pages into [1, 2, 3, 4]', async () => {
    const front = await PDFDocument.create();
    front.addPage([100, 300]); // page 1
    front.addPage([300, 300]); // page 3
    const back = await PDFDocument.create();
    back.addPage([400, 300]); // page 4 (scanned last-first)
    back.addPage([200, 300]); // page 2

    const { blob } = await interleaveFrontAndBackPdfs(
      new File([new Uint8Array(await front.save())], 'front.pdf'),
      new File([new Uint8Array(await back.save())], 'back.pdf'),
      true,
    );
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPages().map((p) => p.getWidth())).toEqual([100, 200, 300, 400]);
  });
});
