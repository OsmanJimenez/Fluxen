import { PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export type OddEvenParity = 'odd' | 'even';

export async function extractOddOrEvenPages(
  file: File,
  parity: OddEvenParity,
): Promise<{ blob: Blob; extractedCount: number; sourcePages: number }> {
  const src = await loadPdfLibDoc(file);
  const total = src.getPageCount();
  const indices: number[] = [];
  for (let i = 0; i < total; i++) {
    const pageNum = i + 1;
    if ((parity === 'odd' && pageNum % 2 === 1) || (parity === 'even' && pageNum % 2 === 0)) {
      indices.push(i);
    }
  }
  if (indices.length === 0) {
    throw new Error(`El documento de ${total} página(s) no tiene páginas ${parity === 'odd' ? 'impares' : 'pares'}.`);
  }
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, indices);
  for (const p of copied) out.addPage(p);
  return { blob: await savePdfLibBlob(out), extractedCount: out.getPageCount(), sourcePages: total };
}
