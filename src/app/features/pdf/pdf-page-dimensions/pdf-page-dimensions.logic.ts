import { loadPdfLibDoc, PAPER_SIZES } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfPageDimRow {
  readonly page: number;
  readonly widthPt: number;
  readonly heightPt: number;
  readonly widthMm: number;
  readonly heightMm: number;
  readonly rotation: number;
  readonly orientation: 'Vertical' | 'Horizontal' | 'Cuadrada';
  readonly paperName: string;
}

export async function inspectPdfPageDimensions(file: File): Promise<PdfPageDimRow[]> {
  const doc = await loadPdfLibDoc(file);
  return doc.getPages().map((p, idx) => {
    const { width, height } = p.getSize();
    const rot = p.getRotation().angle;
    const effW = rot % 180 === 90 ? height : width;
    const effH = rot % 180 === 90 ? width : height;
    const shortSide = Math.min(effW, effH);
    const longSide = Math.max(effW, effH);
    const matched = PAPER_SIZES.find((ps) => Math.abs(shortSide - ps.width) <= 8 && Math.abs(longSide - ps.height) <= 8);

    return {
      page: idx + 1,
      widthPt: Math.round(effW * 10) / 10,
      heightPt: Math.round(effH * 10) / 10,
      widthMm: Math.round((effW * 25.4) / 72),
      heightMm: Math.round((effH * 25.4) / 72),
      rotation: rot,
      orientation: Math.abs(effW - effH) < 2 ? 'Cuadrada' : effW > effH ? 'Horizontal' : 'Vertical',
      paperName: matched?.id ?? 'Personalizado',
    };
  });
}
