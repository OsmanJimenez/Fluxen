import { PDFDocument } from '@cantoo/pdf-lib';
import { createZipBlob } from '../../../infrastructure/archives/zip-builder';
import { loadPdfLibDoc, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export async function splitPdfByChunkSize(
  file: File,
  pagesPerChunk: number,
): Promise<{ zipBlob: Blob; partCount: number; sourcePages: number }> {
  const chunk = Math.max(1, Math.floor(pagesPerChunk));
  const src = await loadPdfLibDoc(file);
  const total = src.getPageCount();
  const baseName = file.name.replace(/\.pdf$/i, '');
  const entries: { name: string; blob: Blob }[] = [];

  for (let start = 0; start < total; start += chunk) {
    const end = Math.min(total, start + chunk);
    const indices = Array.from({ length: end - start }, (_, i) => start + i);
    const out = await PDFDocument.create();
    const copied = await out.copyPages(src, indices);
    for (const p of copied) out.addPage(p);
    entries.push({
      name: `${baseName}-p${start + 1}-${end}.pdf`,
      blob: await savePdfLibBlob(out),
    });
  }

  return { zipBlob: await createZipBlob(entries), partCount: entries.length, sourcePages: total };
}
