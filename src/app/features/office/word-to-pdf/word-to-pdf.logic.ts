import { PDFDocument, StandardFonts } from '@cantoo/pdf-lib';
import { extractDocxParagraphs } from '../../../infrastructure/documents/ooxml-reader';
import {
  PAPER_SIZES,
  sanitizeWinAnsi,
  savePdfLibBlob,
  wrapTextToLines,
} from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface WordToPdfResult {
  readonly paragraphs: readonly string[];
  readonly pageCount: number;
  readonly pdfBlob: Blob;
  readonly outputName: string;
}

export async function convertDocxToPdf(file: File): Promise<WordToPdfResult> {
  const paragraphs = await extractDocxParagraphs(file);
  if (paragraphs.length === 0) {
    throw new Error('No se encontró contenido textual extraíble en word/document.xml.');
  }

  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const a4 = PAPER_SIZES[0];
  const margin = 52;
  const fontSize = 11;
  const lineHeight = 16;

  let page = doc.addPage([a4.width, a4.height]);
  let y = a4.height - margin;

  for (const para of paragraphs) {
    const wrapped = wrapTextToLines(sanitizeWinAnsi(para), 84);
    for (const line of wrapped) {
      if (y < margin + lineHeight) {
        page = doc.addPage([a4.width, a4.height]);
        y = a4.height - margin;
      }
      page.drawText(line, { x: margin, y, size: fontSize, font });
      y -= lineHeight;
    }
    y -= 8;
  }

  const pdfBlob = await savePdfLibBlob(doc);
  return {
    paragraphs,
    pageCount: doc.getPageCount(),
    pdfBlob,
    outputName: file.name.replace(/\.docx$/i, '') + '.pdf',
  };
}
