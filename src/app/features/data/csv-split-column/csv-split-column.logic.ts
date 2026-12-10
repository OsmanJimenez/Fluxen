import { parseCsvTable, unparseCsvTable } from '../../../infrastructure/data/csv-helpers';

export function splitCsvColumn(rawCsv: string, colIdx: number, delimiter: string): string {
  const table = parseCsvTable(rawCsv);
  if (table.headers.length === 0) return '';
  const sep = delimiter || ' ';
  const splitRows = table.rows.map((r) => (r[colIdx] ?? '').split(sep).map((s) => s.trim()));
  const maxParts = Math.max(1, ...splitRows.map((p) => p.length));
  const baseName = table.headers[colIdx] || 'col';
  const newHeaders = [
    ...table.headers,
    ...Array.from({ length: maxParts }, (_, i) => `${baseName}_${i + 1}`),
  ];
  const newRows = table.rows.map((r, i) => [
    ...r,
    ...Array.from({ length: maxParts }, (_, j) => splitRows[i][j] ?? ''),
  ]);
  return unparseCsvTable(newHeaders, newRows);
}
