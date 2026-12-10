import { rgb, StandardFonts } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, sanitizeWinAnsi, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfEditorOperation {
  readonly title?: string;
  readonly author?: string;
  readonly stampText?: string;
  readonly stampPage?: number;
  readonly stampX?: number;
  readonly stampY?: number;
}

export async function editPdfDocument(
  file: File,
  op: PdfEditorOperation,
): Promise<{ blob: Blob; pageCount: number }> {
  const doc = await loadPdfLibDoc(file);
  if (op.title !== undefined && op.title.trim()) doc.setTitle(op.title.trim());
  if (op.author !== undefined && op.author.trim()) doc.setAuthor(op.author.trim());

  if (op.stampText?.trim()) {
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const idx = Math.max(0, Math.min(doc.getPageCount() - 1, (op.stampPage ?? 1) - 1));
    doc.getPage(idx).drawText(sanitizeWinAnsi(op.stampText.trim()), {
      x: op.stampX ?? 48,
      y: op.stampY ?? 760,
      size: 12,
      font,
      color: rgb(0.08, 0.1, 0.16),
    });
  }
  return { blob: await savePdfLibBlob(doc), pageCount: doc.getPageCount() };
}
