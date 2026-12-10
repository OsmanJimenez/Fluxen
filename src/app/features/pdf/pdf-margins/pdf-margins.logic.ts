import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, safeEmbedPage, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfMarginPadding {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

export async function addPdfMargins(
  file: File,
  pad: PdfMarginPadding,
): Promise<{ blob: Blob; pageCount: number }> {
  const src = await loadPdfLibDoc(file);
  const out = await PDFDocument.create();
  const top = Math.max(0, pad.top);
  const right = Math.max(0, pad.right);
  const bottom = Math.max(0, pad.bottom);
  const left = Math.max(0, pad.left);

  for (const srcPage of src.getPages()) {
    const { width, height } = srcPage.getSize();
    const page = out.addPage([width + left + right, height + top + bottom]);
    const embedded = await safeEmbedPage(out, srcPage);
    if (embedded) {
      page.drawPage(embedded, { x: left, y: bottom });
    }
  }

  return { blob: await savePdfLibBlob(out), pageCount: out.getPageCount() };
}
