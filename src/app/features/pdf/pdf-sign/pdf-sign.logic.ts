import { rgb, StandardFonts } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, sanitizeWinAnsi, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfSignOptions {
  readonly pageNumber: number;
  readonly pngBytes?: Uint8Array;
  readonly typedSignature?: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
}

export async function placeSignatureOnPdf(
  file: File,
  opt: PdfSignOptions,
): Promise<{ blob: Blob; signedPage: number }> {
  const doc = await loadPdfLibDoc(file);
  const idx = Math.max(0, Math.min(doc.getPageCount() - 1, Math.floor(opt.pageNumber) - 1));
  const page = doc.getPage(idx);

  if (opt.pngBytes && opt.pngBytes.length > 8) {
    const img = await doc.embedPng(opt.pngBytes);
    const targetW = Math.max(60, Math.min(360, opt.width));
    const targetH = (img.height / img.width) * targetW;
    page.drawImage(img, { x: opt.x, y: opt.y, width: targetW, height: targetH });
  } else if (opt.typedSignature?.trim()) {
    const font = await doc.embedFont(StandardFonts.TimesRomanItalic);
    page.drawText(sanitizeWinAnsi(opt.typedSignature.trim()), {
      x: opt.x,
      y: opt.y,
      size: 24,
      font,
      color: rgb(0.05, 0.12, 0.35),
    });
  } else {
    throw new Error('Dibuja tu firma en el lienzo o escribe una firma tipográfica.');
  }

  return { blob: await savePdfLibBlob(doc), signedPage: idx + 1 };
}
