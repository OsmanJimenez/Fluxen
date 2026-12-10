import { parseCsvTable, unparseCsvTable } from '../../../infrastructure/data/csv-helpers';

export function mergeCsvColumns(
  rawCsv: string,
  colA: number,
  colB: number,
  separator: string,
  newHeader: string,
): string {
  const table = parseCsvTable(rawCsv);
  if (table.headers.length === 0) return '';
  const headers = [...table.headers, newHeader.trim() || 'combinada'];
  const rows = table.rows.map((r) => [...r, `${r[colA] ?? ''}${separator}${r[colB] ?? ''}`]);
  return unparseCsvTable(headers, rows);
}
