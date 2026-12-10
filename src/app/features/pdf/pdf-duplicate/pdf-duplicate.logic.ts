import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, parsePageSelection, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function duplicatePdfPages(
  file: File,
  selectionSpec: string,
  extraCopies = 1,
): Promise<{ blob: Blob; totalPages: number }> {
  const copies = Math.max(1, Math.min(20, Math.floor(extraCopies)));
  const src = await loadPdfLibDoc(file);
  const total = src.getPageCount();
  const targetSet = new Set(parsePageSelection(selectionSpec, total));

  const orderedIndices: number[] = [];
  for (let i = 0; i < total; i++) {
    orderedIndices.push(i);
    if (targetSet.has(i)) {
      for (let c = 0; c < copies; c++) orderedIndices.push(i);
    }
  }

  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, orderedIndices);
  for (const p of copied) out.addPage(p);
  return { blob: await savePdfLibBlob(out), totalPages: out.getPageCount() };
}
