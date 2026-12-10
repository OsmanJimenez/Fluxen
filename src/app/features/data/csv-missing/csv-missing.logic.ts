import { parseCsvTable } from '../../../infrastructure/data/csv-helpers';

export interface MissingColStat {
  readonly column: string;
  readonly total: number;
  readonly missing: number;
  readonly missingPercent: number;
}

export function analyzeMissingCells(rawCsv: string): readonly MissingColStat[] {
  const table = parseCsvTable(rawCsv);
  const total = table.rows.length;
  return table.headers.map((col, idx) => {
    const missing = table.rows.filter((r) => !(r[idx] ?? '').trim()).length;
    return {
      column: col || `Col ${idx + 1}`,
      total,
      missing,
      missingPercent: total > 0 ? Math.round((missing / total) * 1000) / 10 : 0,
    };
  });
}
