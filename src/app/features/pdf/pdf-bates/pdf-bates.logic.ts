import { rgb, StandardFonts } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, sanitizeWinAnsi, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface BatesOptions {
  readonly prefix: string;
  readonly suffix: string;
  readonly startNumber: number;
  readonly digits: number;
  readonly position: 'bottom-right' | 'bottom-left' | 'top-right';
}

export function formatBatesLabel(indexZeroBased: number, opt: BatesOptions): string {
  const num = Math.max(0, Math.floor(opt.startNumber)) + indexZeroBased;
  const pad = Math.max(1, Math.min(12, Math.floor(opt.digits)));
  return `${opt.prefix}${String(num).padStart(pad, '0')}${opt.suffix}`;
}

export async function applyBatesNumbering(
  file: File,
  opt: BatesOptions,
): Promise<{ blob: Blob; firstLabel: string; lastLabel: string; pageCount: number }> {
  const doc = await loadPdfLibDoc(file);
  const font = await doc.embedFont(StandardFonts.CourierBold);
  const pages = doc.getPages();
  const size = 10;

  let firstLabel = '';
  let lastLabel = '';
  pages.forEach((page, i) => {
    const label = sanitizeWinAnsi(formatBatesLabel(i, opt));
    if (i === 0) firstLabel = label;
    lastLabel = label;
    const { width, height } = page.getSize();
    const tw = font.widthOfTextAtSize(label, size);
    const x = opt.position === 'bottom-left' ? 28 : Math.max(24, width - tw - 28);
    const y = opt.position === 'top-right' ? height - 28 : 22;
    page.drawText(label, { x, y, size, font, color: rgb(0.1, 0.1, 0.15) });
  });

  return { blob: await savePdfLibBlob(doc), firstLabel, lastLabel, pageCount: pages.length };
}
