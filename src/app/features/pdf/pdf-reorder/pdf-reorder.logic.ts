import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, parsePageSelection, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function reorderPdfPages(
  file: File,
  orderSpec: string,
): Promise<{ blob: Blob; pageCount: number }> {
  const src = await loadPdfLibDoc(file);
  const indices = parsePageSelection(orderSpec, src.getPageCount());
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, indices);
  for (const p of copied) out.addPage(p);
  return { blob: await savePdfLibBlob(out), pageCount: out.getPageCount() };
}
