import { loadPdfLibDoc, PAPER_SIZES } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfPageCounterReport {
  readonly totalPages: number;
  readonly portraitCount: number;
  readonly landscapeCount: number;
  readonly squareCount: number;
  readonly sizeDistribution: readonly { label: string; count: number }[];
}

export function identifyPaperName(w: number, h: number): string {
  const shortSide = Math.min(w, h);
  const longSide = Math.max(w, h);
  for (const p of PAPER_SIZES) {
    if (Math.abs(shortSide - p.width) <= 8 && Math.abs(longSide - p.height) <= 8) {
      return p.id;
    }
  }
  return `Personalizado (${Math.round(w)}×${Math.round(h)} pt)`;
}

export async function countPdfPagesAndSizes(file: File): Promise<PdfPageCounterReport> {
  const doc = await loadPdfLibDoc(file);
  let portraitCount = 0;
  let landscapeCount = 0;
  let squareCount = 0;
  const counts = new Map<string, number>();

  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const rot = page.getRotation().angle % 180;
    const effW = rot === 90 ? height : width;
    const effH = rot === 90 ? width : height;
    if (Math.abs(effW - effH) < 2) squareCount++;
    else if (effW > effH) landscapeCount++;
    else portraitCount++;

    const paper = identifyPaperName(effW, effH);
    counts.set(paper, (counts.get(paper) ?? 0) + 1);
  }

  return {
    totalPages: doc.getPageCount(),
    portraitCount,
    landscapeCount,
    squareCount,
    sizeDistribution: Array.from(counts.entries()).map(([label, count]) => ({ label, count })),
  };
}
