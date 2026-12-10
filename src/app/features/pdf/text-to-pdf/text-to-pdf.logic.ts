import { PDFDocument, StandardFonts } from '@cantoo/pdf-lib';
import {
  PAPER_SIZES,
  PaperSizePt,
  sanitizeWinAnsi,
  savePdfLibBlob,
  wrapTextToLines,
} from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface TextToPdfOptions {
  readonly paperId: PaperSizePt['id'];
  readonly fontSize: number;
  readonly marginPt: number;
}

export async function convertPlainTextToPdf(
  text: string,
  options: TextToPdfOptions = { paperId: 'A4', fontSize: 11, marginPt: 48 },
): Promise<{ blob: Blob; pageCount: number }> {
  const trimmed = text.trim();
  if (!trimmed) throw new Error('Ingresa algún texto para generar el PDF.');

  const paper = PAPER_SIZES.find((p) => p.id === options.paperId) ?? PAPER_SIZES[0];
  const fontSize = Math.max(8, Math.min(28, options.fontSize));
  const margin = Math.max(24, Math.min(96, options.marginPt));
  const lineHeight = Math.round(fontSize * 1.45);
  const maxChars = Math.max(24, Math.floor((paper.width - margin * 2) / (fontSize * 0.55)));

  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const lines = wrapTextToLines(sanitizeWinAnsi(trimmed), maxChars);

  let page = doc.addPage([paper.width, paper.height]);
  let y = paper.height - margin;

  for (const line of lines) {
    if (y < margin + lineHeight) {
      page = doc.addPage([paper.width, paper.height]);
      y = paper.height - margin;
    }
    if (line) page.drawText(line, { x: margin, y, size: fontSize, font });
    y -= lineHeight;
  }

  return { blob: await savePdfLibBlob(doc), pageCount: doc.getPageCount() };
}
