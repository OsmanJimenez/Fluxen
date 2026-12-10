import { degrees, rgb, StandardFonts } from '@cantoo/pdf-lib';
import { loadPdfLibDoc, sanitizeWinAnsi, savePdfLibBlob } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfStudioPipelineOptions {
  readonly rotateDegrees: 0 | 90 | 180 | 270;
  readonly watermarkText: string;
  readonly addPageNumbers: boolean;
  readonly stripMetadata: boolean;
}

export async function runPdfStudioPipeline(
  file: File,
  opt: PdfStudioPipelineOptions,
): Promise<{ blob: Blob; pageCount: number; appliedSteps: readonly string[] }> {
  const doc = await loadPdfLibDoc(file);
  const pages = doc.getPages();
  const appliedSteps: string[] = [];

  if (opt.rotateDegrees !== 0) {
    for (const p of pages) p.setRotation(degrees((p.getRotation().angle + opt.rotateDegrees) % 360));
    appliedSteps.push(`Rotación +${opt.rotateDegrees}°`);
  }

  const wm = sanitizeWinAnsi(opt.watermarkText.trim());
  if (wm) {
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    for (const p of pages) {
      const { width, height } = p.getSize();
      p.drawText(wm, { x: width * 0.2, y: height * 0.45, size: 40, font: bold, color: rgb(0.5, 0.5, 0.55), opacity: 0.25, rotate: degrees(45) });
    }
    appliedSteps.push('Marca de agua');
  }

  if (opt.addPageNumbers) {
    const font = await doc.embedFont(StandardFonts.Helvetica);
    pages.forEach((p, idx) => {
      const label = `${idx + 1} / ${pages.length}`;
      const tw = font.widthOfTextAtSize(label, 10);
      p.drawText(label, { x: (p.getWidth() - tw) / 2, y: 20, size: 10, font, color: rgb(0.25, 0.28, 0.35) });
    });
    appliedSteps.push('Numeración de páginas');
  }

  if (opt.stripMetadata) {
    doc.setTitle('');
    doc.setAuthor('');
    doc.setSubject('');
    doc.setKeywords([]);
    doc.setCreator('');
    doc.setProducer('');
    appliedSteps.push('Limpieza de metadatos');
  }

  return { blob: await savePdfLibBlob(doc), pageCount: pages.length, appliedSteps };
}
