import { PDFName } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function stripPdfMetadata(file: File): Promise<{ blob: Blob; hadXmp: boolean }> {
  const doc = await loadPdfLibDoc(file);
  const hadXmp = doc.catalog.has(PDFName.of('Metadata'));

  doc.setTitle('');
  doc.setAuthor('');
  doc.setSubject('');
  doc.setKeywords([]);
  doc.setCreator('');
  doc.setProducer('');
  doc.catalog.delete(PDFName.of('Metadata'));

  return { blob: await savePdfLibBlob(doc), hadXmp };
}
