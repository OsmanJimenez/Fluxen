import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, PAPER_SIZES, safeEmbedPage, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export function computeSaddleStitchPairs(totalPages: number): readonly [number | null, number | null][] {
  const padded = Math.ceil(Math.max(1, totalPages) / 4) * 4;
  const pairs: [number | null, number | null][] = [];
  const half = padded / 2;
  for (let i = 0; i < half; i++) {
    const high = padded - i;
    const low = i + 1;
    const left = i % 2 === 0 ? high : low;
    const right = i % 2 === 0 ? low : high;
    pairs.push([left <= totalPages ? left - 1 : null, right <= totalPages ? right - 1 : null]);
  }
  return pairs;
}

export async function createPdfBooklet(
  file: File,
): Promise<{ blob: Blob; sheetCount: number; paddedPages: number }> {
  const src = await loadPdfLibDoc(file);
  const srcPages = src.getPages();
  const pairs = computeSaddleStitchPairs(srcPages.length);
  const a4 = PAPER_SIZES[0];
  const sheetW = a4.height; // landscape A4
  const sheetH = a4.width;
  const halfW = sheetW / 2;

  const out = await PDFDocument.create();
  for (const [leftIdx, rightIdx] of pairs) {
    const sheet = out.addPage([sheetW, sheetH]);
    if (leftIdx !== null) {
      const emb = await safeEmbedPage(out, srcPages[leftIdx]);
      if (emb) {
        const scale = Math.min(halfW / emb.width, sheetH / emb.height);
        const dw = emb.width * scale;
        const dh = emb.height * scale;
        sheet.drawPage(emb, { x: (halfW - dw) / 2, y: (sheetH - dh) / 2, width: dw, height: dh });
      }
    }
    if (rightIdx !== null) {
      const emb = await safeEmbedPage(out, srcPages[rightIdx]);
      if (emb) {
        const scale = Math.min(halfW / emb.width, sheetH / emb.height);
        const dw = emb.width * scale;
        const dh = emb.height * scale;
        sheet.drawPage(emb, { x: halfW + (halfW - dw) / 2, y: (sheetH - dh) / 2, width: dw, height: dh });
      }
    }
  }

  return {
    blob: await savePdfLibBlob(out),
    sheetCount: out.getPageCount(),
    paddedPages: pairs.length * 2,
  };
}
