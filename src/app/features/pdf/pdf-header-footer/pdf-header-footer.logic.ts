import { rgb, StandardFonts } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, sanitizeWinAnsi, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export function resolveHeaderFooterTokens(
  template: string,
  page: number,
  pages: number,
  fileName: string,
  dateStr: string,
): string {
  return template
    .replace(/\{page\}/gi, String(page))
    .replace(/\{pages\}/gi, String(pages))
    .replace(/\{filename\}/gi, fileName)
    .replace(/\{date\}/gi, dateStr);
}

export async function stampHeaderAndFooter(
  file: File,
  headerTemplate: string,
  footerTemplate: string,
): Promise<{ blob: Blob; pageCount: number }> {
  const doc = await loadPdfLibDoc(file);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  const dateStr = new Date().toISOString().slice(0, 10);
  const size = 9.5;

  pages.forEach((p, idx) => {
    const { width, height } = p.getSize();
    const hText = sanitizeWinAnsi(
      resolveHeaderFooterTokens(headerTemplate, idx + 1, pages.length, file.name, dateStr).trim(),
    );
    const fText = sanitizeWinAnsi(
      resolveHeaderFooterTokens(footerTemplate, idx + 1, pages.length, file.name, dateStr).trim(),
    );
    if (hText) {
      const tw = font.widthOfTextAtSize(hText, size);
      p.drawText(hText, { x: Math.max(24, (width - tw) / 2), y: height - 26, size, font, color: rgb(0.3, 0.33, 0.4) });
    }
    if (fText) {
      const tw = font.widthOfTextAtSize(fText, size);
      p.drawText(fText, { x: Math.max(24, (width - tw) / 2), y: 18, size, font, color: rgb(0.3, 0.33, 0.4) });
    }
  });

  return { blob: await savePdfLibBlob(doc), pageCount: pages.length };
}
