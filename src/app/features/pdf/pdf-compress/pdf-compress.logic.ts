import { PDFName } from '@cantoo/pdf-lib';
import { loadPdfLibDoc } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfCompressResult {
  readonly blob: Blob;
  readonly originalBytes: number;
  readonly outputBytes: number;
  readonly savedBytes: number;
  readonly savedPercent: number;
}

export async function optimizePdfStructure(
  file: File,
  stripMetadata = true,
): Promise<PdfCompressResult> {
  const originalBytes = file.size;
  const doc = await loadPdfLibDoc(file);

  if (stripMetadata) {
    doc.setTitle('');
    doc.setAuthor('');
    doc.setSubject('');
    doc.setKeywords([]);
    doc.setCreator('');
    doc.setProducer('');
    doc.catalog.delete(PDFName.of('Metadata'));
  }

  const outBytes = await doc.save({ useObjectStreams: true, addDefaultPage: false });
  const blob = new Blob(
    [outBytes.buffer.slice(outBytes.byteOffset, outBytes.byteOffset + outBytes.byteLength) as ArrayBuffer],
    { type: 'application/pdf' },
  );
  const savedBytes = originalBytes - blob.size;
  const savedPercent = originalBytes > 0 ? Math.round((savedBytes / originalBytes) * 1000) / 10 : 0;

  return { blob, originalBytes, outputBytes: blob.size, savedBytes, savedPercent };
}
