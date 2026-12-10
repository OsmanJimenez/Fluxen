import { rgb, StandardFonts } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, sanitizeWinAnsi, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export type StampCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export async function stampDateOnPdf(
  file: File,
  dateText: string,
  corner: StampCorner = 'top-right',
  fontSize = 10,
): Promise<{ blob: Blob; pageCount: number }> {
  const safeText = sanitizeWinAnsi(dateText.trim());
  if (!safeText) throw new Error('Ingresa una fecha válida.');
  const doc = await loadPdfLibDoc(file);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const size = Math.max(8, Math.min(24, fontSize));

  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const tw = font.widthOfTextAtSize(safeText, size);
    const x = corner.endsWith('right') ? Math.max(24, width - tw - 28) : 28;
    const y = corner.startsWith('top') ? height - 28 - size : 24;
    page.drawText(safeText, { x, y, size, font, color: rgb(0.2, 0.2, 0.25) });
  }
  return { blob: await savePdfLibBlob(doc), pageCount: doc.getPageCount() };
}
