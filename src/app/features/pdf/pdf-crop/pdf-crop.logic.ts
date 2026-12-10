import { loadPdfLibDoc, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfCropInsets {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

export async function cropPdfMargins(
  file: File,
  insets: PdfCropInsets,
): Promise<{ blob: Blob; pageCount: number }> {
  const doc = await loadPdfLibDoc(file);
  const top = Math.max(0, insets.top);
  const right = Math.max(0, insets.right);
  const bottom = Math.max(0, insets.bottom);
  const left = Math.max(0, insets.left);

  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const nextW = width - left - right;
    const nextH = height - top - bottom;
    if (nextW < 36 || nextH < 36) {
      throw new Error('El recorte excede las dimensiones mínimas visibles de alguna página.');
    }
    page.setCropBox(left, bottom, nextW, nextH);
    page.setMediaBox(left, bottom, nextW, nextH);
  }

  return { blob: await savePdfLibBlob(doc), pageCount: doc.getPageCount() };
}
