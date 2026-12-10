import { parseCsvTable } from '../../../infrastructure/data/csv-helpers';

export function buildCsvStudioPreview(rawCsv: string, search: string): {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
  totalRows: number;
} {
  const table = parseCsvTable(rawCsv);
  const q = search.trim().toLowerCase();
  const rows = q ? table.rows.filter((r) => r.some((c) => c.toLowerCase().includes(q))) : table.rows;
  return { headers: table.headers, rows, totalRows: table.rows.length };
}
