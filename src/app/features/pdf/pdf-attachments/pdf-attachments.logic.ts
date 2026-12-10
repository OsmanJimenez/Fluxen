import { PDFDict, PDFHexString, PDFName, PDFRawStream, PDFString } from '@cantoo/pdf-lib';
import { loadPdfLibDoc } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfEmbeddedAttachment {
  readonly name: string;
  readonly byteSize: number;
  readonly blob: Blob;
}

export async function extractPdfAttachments(file: File): Promise<PdfEmbeddedAttachment[]> {
  const doc = await loadPdfLibDoc(file);
  const names = doc.catalog.lookupMaybe(PDFName.of('Names'), PDFDict);
  if (!names) return [];
  const embedded = names.lookupMaybe(PDFName.of('EmbeddedFiles'), PDFDict);
  if (!embedded) return [];

  const results: PdfEmbeddedAttachment[] = [];
  const namesArray = embedded.lookup(PDFName.of('Names'));
  if (!namesArray || !('asArray' in namesArray)) return [];
  const arr = (namesArray as { asArray(): unknown[] }).asArray();

  for (let i = 0; i + 1 < arr.length; i += 2) {
    const rawName = arr[i];
    const specRef = arr[i + 1];
    const spec = doc.context.lookupMaybe(specRef as never, PDFDict);
    if (!spec) continue;
    const ef = spec.lookupMaybe(PDFName.of('EF'), PDFDict);
    if (!ef) continue;
    const streamObj = ef.lookup(PDFName.of('F'));
    if (!(streamObj instanceof PDFRawStream)) continue;
    const fileName =
      rawName instanceof PDFString || rawName instanceof PDFHexString
        ? rawName.decodeText()
        : `adjunto-${i / 2 + 1}.bin`;
    const bytes = streamObj.getContents();
    results.push({
      name: fileName,
      byteSize: bytes.byteLength,
      blob: new Blob([bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer]),
    });
  }
  return results;
}
