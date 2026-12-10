import { rgb, StandardFonts } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, sanitizeWinAnsi, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfAnnotationItem {
  readonly pageNumber: number;
  readonly kind: 'highlight' | 'comment';
  readonly text: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export async function applyPdfAnnotations(
  file: File,
  items: readonly PdfAnnotationItem[],
): Promise<{ blob: Blob; appliedCount: number }> {
  if (items.length === 0) throw new Error('Añade al menos una anotación o resaltado.');
  const doc = await loadPdfLibDoc(file);
  const font = await doc.embedFont(StandardFonts.Helvetica);

  for (const item of items) {
    const idx = Math.max(0, Math.min(doc.getPageCount() - 1, Math.floor(item.pageNumber) - 1));
    const page = doc.getPage(idx);
    if (item.kind === 'highlight') {
      page.drawRectangle({
        x: item.x,
        y: item.y,
        width: Math.max(10, item.width),
        height: Math.max(10, item.height),
        color: rgb(1, 0.92, 0.2),
        opacity: 0.35,
      });
    } else {
      page.drawRectangle({
        x: item.x,
        y: item.y,
        width: Math.max(80, item.width),
        height: Math.max(24, item.height),
        color: rgb(1, 0.97, 0.78),
        borderColor: rgb(0.85, 0.65, 0.1),
        borderWidth: 1,
      });
      page.drawText(sanitizeWinAnsi(item.text || 'Nota'), {
        x: item.x + 6,
        y: item.y + Math.max(8, item.height / 2 - 4),
        size: 10,
        font,
        color: rgb(0.15, 0.15, 0.15),
      });
    }
  }
  return { blob: await savePdfLibBlob(doc), appliedCount: items.length };
}
