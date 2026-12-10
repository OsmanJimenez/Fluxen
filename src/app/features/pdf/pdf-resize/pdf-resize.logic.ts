import { PDFDocument } from '@cantoo/pdf-lib';
import {
  loadPdfLibDoc,
  PAPER_SIZES,
  PaperSizePt,
  safeEmbedPage,
  savePdfLibBlob,
} from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function resizePdfToPaper(
  file: File,
  paperId: PaperSizePt['id'],
): Promise<{ blob: Blob; pageCount: number; width: number; height: number }> {
  const paper = PAPER_SIZES.find((p) => p.id === paperId) ?? PAPER_SIZES[0];
  const src = await loadPdfLibDoc(file);
  const out = await PDFDocument.create();

  for (const srcPage of src.getPages()) {
    const target = out.addPage([paper.width, paper.height]);
    const embedded = await safeEmbedPage(out, srcPage);
    if (!embedded) continue;
    const scale = Math.min(paper.width / embedded.width, paper.height / embedded.height);
    const dw = embedded.width * scale;
    const dh = embedded.height * scale;
    target.drawPage(embedded, {
      x: (paper.width - dw) / 2,
      y: (paper.height - dh) / 2,
      width: dw,
      height: dh,
    });
  }

  return {
    blob: await savePdfLibBlob(out),
    pageCount: out.getPageCount(),
    width: paper.width,
    height: paper.height,
  };
}
