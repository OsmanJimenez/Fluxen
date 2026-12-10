import { loadPdfLibDoc } from '../../../infrastructure/pdf/pdf-lib-helpers';

export interface PdfPageDiffRow {
  readonly pageNumber: number;
  readonly leftSize: string;
  readonly rightSize: string;
  readonly leftRotation: number | null;
  readonly rightRotation: number | null;
  readonly status: 'Igual' | 'Diferente' | 'Solo en A' | 'Solo en B';
}

export interface PdfCompareReport {
  readonly leftPages: number;
  readonly rightPages: number;
  readonly identicalStructure: boolean;
  readonly rows: readonly PdfPageDiffRow[];
}

export async function compareTwoPdfs(leftFile: File, rightFile: File): Promise<PdfCompareReport> {
  const [leftDoc, rightDoc] = await Promise.all([loadPdfLibDoc(leftFile), loadPdfLibDoc(rightFile)]);
  const leftPages = leftDoc.getPages();
  const rightPages = rightDoc.getPages();
  const max = Math.max(leftPages.length, rightPages.length);
  const rows: PdfPageDiffRow[] = [];

  for (let i = 0; i < max; i++) {
    const l = leftPages[i];
    const r = rightPages[i];
    if (l && !r) {
      rows.push({
        pageNumber: i + 1,
        leftSize: `${Math.round(l.getWidth())}×${Math.round(l.getHeight())} pt`,
        rightSize: '—',
        leftRotation: l.getRotation().angle,
        rightRotation: null,
        status: 'Solo en A',
      });
    } else if (!l && r) {
      rows.push({
        pageNumber: i + 1,
        leftSize: '—',
        rightSize: `${Math.round(r.getWidth())}×${Math.round(r.getHeight())} pt`,
        leftRotation: null,
        rightRotation: r.getRotation().angle,
        status: 'Solo en B',
      });
    } else if (l && r) {
      const ls = `${Math.round(l.getWidth())}×${Math.round(l.getHeight())} pt`;
      const rs = `${Math.round(r.getWidth())}×${Math.round(r.getHeight())} pt`;
      const lr = l.getRotation().angle;
      const rr = r.getRotation().angle;
      rows.push({
        pageNumber: i + 1,
        leftSize: ls,
        rightSize: rs,
        leftRotation: lr,
        rightRotation: rr,
        status: ls === rs && lr === rr ? 'Igual' : 'Diferente',
      });
    }
  }

  return {
    leftPages: leftPages.length,
    rightPages: rightPages.length,
    identicalStructure: rows.every((r) => r.status === 'Igual'),
    rows,
  };
}
