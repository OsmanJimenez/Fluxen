import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function interleaveFrontAndBackPdfs(
  frontFile: File,
  backFile: File,
  reverseBack = true,
): Promise<{ blob: Blob; totalPages: number }> {
  const frontDoc = await loadPdfLibDoc(frontFile);
  const backDoc = await loadPdfLibDoc(backFile);

  const frontIndices = frontDoc.getPageIndices();
  const backIndices = reverseBack ? [...backDoc.getPageIndices()].reverse() : backDoc.getPageIndices();

  const out = await PDFDocument.create();
  const maxLen = Math.max(frontIndices.length, backIndices.length);

  for (let i = 0; i < maxLen; i++) {
    if (i < frontIndices.length) {
      const [fp] = await out.copyPages(frontDoc, [frontIndices[i]]);
      out.addPage(fp);
    }
    if (i < backIndices.length) {
      const [bp] = await out.copyPages(backDoc, [backIndices[i]]);
      out.addPage(bp);
    }
  }

  return { blob: await savePdfLibBlob(out), totalPages: out.getPageCount() };
}
