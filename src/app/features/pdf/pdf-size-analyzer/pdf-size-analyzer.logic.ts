import { PDFName, PDFRawStream } from '@cantoo/pdf-lib';
import { loadPdfLibDoc } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfSizeCategory {
  readonly label: string;
  readonly bytes: number;
  readonly percent: number;
}

export interface PdfSizeReport {
  readonly totalBytes: number;
  readonly pageCount: number;
  readonly categories: readonly PdfSizeCategory[];
}

export async function analyzePdfSizeComposition(file: File): Promise<PdfSizeReport> {
  const doc = await loadPdfLibDoc(file);
  let imageBytes = 0;
  let fontBytes = 0;
  let otherStreamBytes = 0;

  for (const [, obj] of doc.context.enumerateIndirectObjects()) {
    if (obj instanceof PDFRawStream) {
      const len = obj.getContents().byteLength;
      const subtype = obj.dict.get(PDFName.of('Subtype'))?.toString() ?? '';
      if (subtype === '/Image') {
        imageBytes += len;
      } else if (
        obj.dict.has(PDFName.of('Length1')) ||
        subtype === '/Type1C' ||
        subtype === '/CIDFontType0C'
      ) {
        fontBytes += len;
      } else {
        otherStreamBytes += len;
      }
    }
  }

  const totalBytes = Math.max(1, file.size);
  const overhead = Math.max(0, totalBytes - imageBytes - fontBytes - otherStreamBytes);
  const mk = (label: string, bytes: number): PdfSizeCategory => ({
    label,
    bytes,
    percent: Math.round((bytes / totalBytes) * 1000) / 10,
  });

  return {
    totalBytes: file.size,
    pageCount: doc.getPageCount(),
    categories: [
      mk('Imágenes (/Subtype /Image)', imageBytes),
      mk('Fuentes embebidas', fontBytes),
      mk('Contenido de páginas y otros flujos', otherStreamBytes),
      mk('Estructura, tablas xref y metadatos', overhead),
    ],
  };
}
