import { PDFDocument, StandardFonts } from '@cantoo/pdf-lib';
import { extractXlsxSheets, XlsxSheetData } from '../../../infrastructure/documents/ooxml-reader';
import {
  PAPER_SIZES,
  sanitizeWinAnsi,
  savePdfLibBlob,
} from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface ExcelToPdfResult {
  readonly sheets: readonly XlsxSheetData[];
  readonly pageCount: number;
  readonly pdfBlob: Blob;
  readonly outputName: string;
}

export async function convertXlsxToPdf(file: File): Promise<ExcelToPdfResult> {
  const sheets = await extractXlsxSheets(file);
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  // Landscape A4
  const pageW = PAPER_SIZES[0].height;
  const pageH = PAPER_SIZES[0].width;
  const margin = 40;
  const rowHeight = 16;

  for (const sheet of sheets) {
    let page = doc.addPage([pageW, pageH]);
    let y = pageH - margin;

    page.drawText(sanitizeWinAnsi(sheet.name), { x: margin, y, size: 13, font: bold });
    y -= 24;

    const maxCols = Math.max(1, ...sheet.rows.map((r) => r.length));
    const colWidth = Math.max(60, (pageW - margin * 2) / Math.min(maxCols, 8));

    for (let rIdx = 0; rIdx < sheet.rows.length; rIdx++) {
      if (y < margin + rowHeight) {
        page = doc.addPage([pageW, pageH]);
        y = pageH - margin;
      }
      const row = sheet.rows[rIdx];
      const useFont = rIdx === 0 ? bold : font;
      for (let c = 0; c < Math.min(row.length, 8); c++) {
        const cellText = sanitizeWinAnsi(row[c] ?? '').slice(0, 22);
        page.drawText(cellText, { x: margin + c * colWidth, y, size: 9, font: useFont });
      }
      y -= rowHeight;
    }
  }

  const pdfBlob = await savePdfLibBlob(doc);
  return {
    sheets,
    pageCount: doc.getPageCount(),
    pdfBlob,
    outputName: file.name.replace(/\.xlsx$/i, '') + '.pdf',
  };
}
