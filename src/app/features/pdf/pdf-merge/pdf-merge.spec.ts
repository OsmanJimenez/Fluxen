import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { mergePdfFiles } from './pdf-merge.logic';

async function makePdfFile(pages: number, name: string): Promise<File> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pages; i++) doc.addPage([300 + i * 10, 400]);
  return new File([new Uint8Array(await doc.save())], name, { type: 'application/pdf' });
}

describe('pdf-merge logic', () => {
  it('merges multiple PDFs preserving exact page count and order', async () => {
    const a = await makePdfFile(2, 'a.pdf');
    const b = await makePdfFile(3, 'b.pdf');
    const { blob, totalPages } = await mergePdfFiles([a, b]);
    expect(totalPages).toBe(5);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getPageCount()).toBe(5);
    expect(loaded.getPage(0).getWidth()).toBe(300);
    expect(loaded.getPage(2).getWidth()).toBe(300);
  });
});
