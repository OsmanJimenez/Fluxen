import { degrees, PDFDocument } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface OrganizedPageSlot {
  readonly sourceIndex: number;
  readonly extraRotation: number;
  readonly width: number;
  readonly height: number;
}

export async function loadOrganizerSlots(file: File): Promise<OrganizedPageSlot[]> {
  const doc = await loadPdfLibDoc(file);
  return doc.getPages().map((p, idx) => {
    const { width, height } = p.getSize();
    return { sourceIndex: idx, extraRotation: 0, width: Math.round(width), height: Math.round(height) };
  });
}

export async function exportOrganizedPdf(
  file: File,
  slots: readonly OrganizedPageSlot[],
): Promise<{ blob: Blob; pageCount: number }> {
  if (slots.length === 0) throw new Error('Conserva al menos una página antes de exportar.');
  const src = await loadPdfLibDoc(file);
  const out = await PDFDocument.create();

  for (const slot of slots) {
    const [copied] = await out.copyPages(src, [slot.sourceIndex]);
    if (slot.extraRotation !== 0) {
      const cur = copied.getRotation().angle;
      copied.setRotation(degrees((cur + slot.extraRotation) % 360));
    }
    out.addPage(copied);
  }
  return { blob: await savePdfLibBlob(out), pageCount: out.getPageCount() };
}
