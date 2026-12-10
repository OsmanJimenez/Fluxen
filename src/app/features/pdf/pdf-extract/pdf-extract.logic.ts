import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, parsePageSelection, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function extractPdfPages(
  file: File,
  selectionSpec: string,
): Promise<{ blob: Blob; extractedCount: number; sourcePages: number }> {
  const src = await loadPdfLibDoc(file);
  const sourcePages = src.getPageCount();
  const indices = parsePageSelection(selectionSpec, sourcePages);
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, indices);
  for (const p of copied) out.addPage(p);
  return { blob: await savePdfLibBlob(out), extractedCount: out.getPageCount(), sourcePages };
}
