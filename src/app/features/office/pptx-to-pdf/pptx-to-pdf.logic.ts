import { PDFDocument, rgb, StandardFonts } from '@cantoo/pdf-lib';
import { extractPptxSlides, PptxSlideData } from '../../../infrastructure/documents/ooxml-reader';
import {
  sanitizeWinAnsi,
  savePdfLibBlob,
  wrapTextToLines,
} from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PptxToPdfResult {
  readonly slides: readonly PptxSlideData[];
  readonly pageCount: number;
  readonly pdfBlob: Blob;
  readonly outputName: string;
}

export async function convertPptxToPdf(file: File): Promise<PptxToPdfResult> {
  const slides = await extractPptxSlides(file);
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  // 16:9 widescreen slide page (960 x 540 pt)
  const slideW = 960;
  const slideH = 540;
  const margin = 56;

  for (const slide of slides) {
    const page = doc.addPage([slideW, slideH]);
    page.drawRectangle({ x: 0, y: 0, width: slideW, height: slideH, color: rgb(0.98, 0.99, 1) });
    page.drawText(sanitizeWinAnsi(slide.title).slice(0, 72), {
      x: margin,
      y: slideH - 72,
      size: 24,
      font: bold,
      color: rgb(0.06, 0.09, 0.16),
    });

    let y = slideH - 120;
    for (const bullet of slide.bullets) {
      const wrapped = wrapTextToLines(sanitizeWinAnsi(bullet), 88);
      for (let i = 0; i < wrapped.length; i++) {
        if (y < 48) break;
        const prefix = i === 0 ? '- ' : '  ';
        page.drawText(prefix + wrapped[i], {
          x: margin,
          y,
          size: 14,
          font,
          color: rgb(0.15, 0.2, 0.28),
        });
        y -= 22;
      }
      y -= 6;
    }

    page.drawText(`${slide.index} / ${slides.length}`, {
      x: slideW - 80,
      y: 24,
      size: 10,
      font,
      color: rgb(0.45, 0.5, 0.58),
    });
  }

  const pdfBlob = await savePdfLibBlob(doc);
  return {
    slides,
    pageCount: doc.getPageCount(),
    pdfBlob,
    outputName: file.name.replace(/\.pptx$/i, '') + '.pdf',
  };
}
