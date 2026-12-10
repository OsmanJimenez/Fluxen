import { degrees } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, parsePageSelection, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export type RotationStep = 90 | 180 | 270;

export async function rotatePdfPages(
  file: File,
  angle: RotationStep,
  pageSpec = '',
): Promise<{ blob: Blob; rotatedCount: number }> {
  const doc = await loadPdfLibDoc(file);
  const indices = parsePageSelection(pageSpec, doc.getPageCount());
  for (const idx of indices) {
    const page = doc.getPage(idx);
    const current = page.getRotation().angle;
    page.setRotation(degrees((current + angle) % 360));
  }
  return { blob: await savePdfLibBlob(doc), rotatedCount: indices.length };
}
