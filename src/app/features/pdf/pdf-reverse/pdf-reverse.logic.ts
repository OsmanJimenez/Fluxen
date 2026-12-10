import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function reversePdfPages(file: File): Promise<{ blob: Blob; pageCount: number }> {
  const src = await loadPdfLibDoc(file);
  const reversedIndices = [...src.getPageIndices()].reverse();
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, reversedIndices);
  for (const p of copied) out.addPage(p);
  return { blob: await savePdfLibBlob(out), pageCount: out.getPageCount() };
}
