import { rgb, StandardFonts } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, sanitizeWinAnsi, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export type PageNumberFormat = 'number' | 'of-total' | 'page-of-total';
export type PageNumberPos = 'bottom-center' | 'bottom-right' | 'top-right';

export function formatPageNumber(pageNum: number, total: number, fmt: PageNumberFormat): string {
  if (fmt === 'number') return String(pageNum);
  if (fmt === 'of-total') return `${pageNum} / ${total}`;
  return `Pagina ${pageNum} de ${total}`;
}

export async function addPdfPageNumbers(
  file: File,
  format: PageNumberFormat = 'of-total',
  position: PageNumberPos = 'bottom-center',
  startAt = 1,
): Promise<{ blob: Blob; pageCount: number }> {
  const doc = await loadPdfLibDoc(file);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  const total = pages.length + Math.max(0, Math.floor(startAt) - 1);
  const size = 10;

  pages.forEach((page, idx) => {
    const label = sanitizeWinAnsi(formatPageNumber(idx + Math.max(1, Math.floor(startAt)), total, format));
    const { width, height } = page.getSize();
    const tw = font.widthOfTextAtSize(label, size);
    const x =
      position === 'bottom-center'
        ? (width - tw) / 2
        : Math.max(24, width - tw - 28);
    const y = position === 'top-right' ? height - 28 : 22;
    page.drawText(label, { x, y, size, font, color: rgb(0.25, 0.28, 0.35) });
  });

  return { blob: await savePdfLibBlob(doc), pageCount: pages.length };
}
