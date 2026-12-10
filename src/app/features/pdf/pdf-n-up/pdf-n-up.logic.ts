import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, PAPER_SIZES, safeEmbedPage, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export type NUpGrid = 2 | 4 | 6 | 9 | 16;

const GRID_DIMS: Record<NUpGrid, { cols: number; rows: number; landscape: boolean }> = {
  2: { cols: 2, rows: 1, landscape: true },
  4: { cols: 2, rows: 2, landscape: false },
  6: { cols: 3, rows: 2, landscape: true },
  9: { cols: 3, rows: 3, landscape: false },
  16: { cols: 4, rows: 4, landscape: false },
};

export async function imposePdfNUp(
  file: File,
  perSheet: NUpGrid = 4,
): Promise<{ blob: Blob; outputSheets: number; sourcePages: number }> {
  const src = await loadPdfLibDoc(file);
  const srcPages = src.getPages();
  const { cols, rows, landscape } = GRID_DIMS[perSheet];
  const a4 = PAPER_SIZES[0];
  const sheetW = landscape ? a4.height : a4.width;
  const sheetH = landscape ? a4.width : a4.height;
  const margin = 18;
  const cellW = (sheetW - margin * (cols + 1)) / cols;
  const cellH = (sheetH - margin * (rows + 1)) / rows;

  const out = await PDFDocument.create();
  for (let i = 0; i < srcPages.length; i += perSheet) {
    const sheet = out.addPage([sheetW, sheetH]);
    const slice = srcPages.slice(i, i + perSheet);
    for (let j = 0; j < slice.length; j++) {
      const embedded = await safeEmbedPage(out, slice[j]);
      if (!embedded) continue;
      const col = j % cols;
      const row = Math.floor(j / cols);
      const scale = Math.min(cellW / embedded.width, cellH / embedded.height);
      const dw = embedded.width * scale;
      const dh = embedded.height * scale;
      const cellX = margin + col * (cellW + margin);
      const cellY = sheetH - margin - (row + 1) * cellH - row * margin;
      sheet.drawPage(embedded, {
        x: cellX + (cellW - dw) / 2,
        y: cellY + (cellH - dh) / 2,
        width: dw,
        height: dh,
      });
    }
  }

  return { blob: await savePdfLibBlob(out), outputSheets: out.getPageCount(), sourcePages: srcPages.length };
}
