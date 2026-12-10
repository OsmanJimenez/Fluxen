import { loadPdfLibDoc, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfMetadataFields {
  readonly title: string;
  readonly author: string;
  readonly subject: string;
  readonly keywords: string;
  readonly creator: string;
  readonly producer: string;
}

export async function readPdfMetadata(file: File): Promise<PdfMetadataFields> {
  const doc = await loadPdfLibDoc(file);
  return {
    title: doc.getTitle() ?? '',
    author: doc.getAuthor() ?? '',
    subject: doc.getSubject() ?? '',
    keywords: doc.getKeywords() ?? '',
    creator: doc.getCreator() ?? '',
    producer: doc.getProducer() ?? '',
  };
}

export async function writePdfMetadata(file: File, meta: PdfMetadataFields): Promise<Blob> {
  const doc = await loadPdfLibDoc(file);
  doc.setTitle(meta.title);
  doc.setAuthor(meta.author);
  doc.setSubject(meta.subject);
  doc.setKeywords(meta.keywords.split(/[,;]+/).map((s) => s.trim()).filter(Boolean));
  doc.setCreator(meta.creator);
  doc.setProducer(meta.producer);
  return savePdfLibBlob(doc);
}
