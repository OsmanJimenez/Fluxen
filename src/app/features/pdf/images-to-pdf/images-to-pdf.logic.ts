import { PDFDocument } from '@cantoo/pdf-lib';
import { PAPER_SIZES, PaperSizePt, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export type ImagesPdfSizeMode = 'fit-image' | PaperSizePt['id'];

export async function buildPdfFromImages(
  files: readonly File[],
  sizeMode: ImagesPdfSizeMode = 'A4',
  marginPt = 24,
): Promise<{ blob: Blob; pageCount: number }> {
  if (files.length === 0) throw new Error('Agrega al menos una imagen PNG o JPG.');

  const doc = await PDFDocument.create();
  for (const file of files) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const isPng =
      bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
    const embedded = isPng ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);

    if (sizeMode === 'fit-image') {
      const page = doc.addPage([embedded.width, embedded.height]);
      page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
    } else {
      const paper = PAPER_SIZES.find((p) => p.id === sizeMode) ?? PAPER_SIZES[0];
      const page = doc.addPage([paper.width, paper.height]);
      const maxW = Math.max(20, paper.width - marginPt * 2);
      const maxH = Math.max(20, paper.height - marginPt * 2);
      const scale = Math.min(maxW / embedded.width, maxH / embedded.height);
      const dw = embedded.width * scale;
      const dh = embedded.height * scale;
      page.drawImage(embedded, {
        x: (paper.width - dw) / 2,
        y: (paper.height - dh) / 2,
        width: dw,
        height: dh,
      });
    }
  }

  return { blob: await savePdfLibBlob(doc), pageCount: doc.getPageCount() };
}
