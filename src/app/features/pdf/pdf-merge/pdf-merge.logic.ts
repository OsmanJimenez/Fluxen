import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function mergePdfFiles(files: readonly File[]): Promise<{ blob: Blob; totalPages: number }> {
  if (files.length < 2) throw new Error('Selecciona al menos 2 archivos PDF para unir.');
  const merged = await PDFDocument.create();
  for (const file of files) {
    const src = await loadPdfLibDoc(file);
    const copied = await merged.copyPages(src, src.getPageIndices());
    for (const page of copied) merged.addPage(page);
  }
  return { blob: await savePdfLibBlob(merged), totalPages: merged.getPageCount() };
}
