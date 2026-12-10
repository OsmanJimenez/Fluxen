import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, parsePageSelection, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function deletePdfPages(
  file: File,
  removeSpec: string,
): Promise<{ blob: Blob; remainingPages: number; removedCount: number }> {
  const src = await loadPdfLibDoc(file);
  const total = src.getPageCount();
  const toRemove = new Set(parsePageSelection(removeSpec, total));
  const keepIndices = src.getPageIndices().filter((idx) => !toRemove.has(idx));
  if (keepIndices.length === 0) {
    throw new Error('No puedes eliminar todas las páginas del documento.');
  }
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, keepIndices);
  for (const p of copied) out.addPage(p);
  return { blob: await savePdfLibBlob(out), remainingPages: out.getPageCount(), removedCount: toRemove.size };
}
