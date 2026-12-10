import { degrees, rgb, StandardFonts } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, sanitizeWinAnsi, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfWatermarkOptions {
  readonly text: string;
  readonly fontSize: number;
  readonly opacity: number;
  readonly angleDeg: number;
}

export async function applyPdfTextWatermark(
  file: File,
  opt: PdfWatermarkOptions,
): Promise<{ blob: Blob; pageCount: number }> {
  const safeText = sanitizeWinAnsi(opt.text.trim());
  if (!safeText) throw new Error('Escribe el texto de la marca de agua.');
  const doc = await loadPdfLibDoc(file);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const size = Math.max(12, Math.min(120, opt.fontSize));
  const opacity = Math.max(0.05, Math.min(0.95, opt.opacity));

  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const tw = font.widthOfTextAtSize(safeText, size);
    page.drawText(safeText, {
      x: Math.max(16, (width - tw * 0.7) / 2),
      y: height * 0.45,
      size,
      font,
      color: rgb(0.45, 0.48, 0.55),
      opacity,
      rotate: degrees(opt.angleDeg),
    });
  }
  return { blob: await savePdfLibBlob(doc), pageCount: doc.getPageCount() };
}
