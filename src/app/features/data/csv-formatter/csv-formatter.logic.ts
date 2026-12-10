import { parseCsvTable, unparseCsvTable } from '../../../infrastructure/data/csv-helpers';

export function formatCsvString(
  rawCsv: string,
  opt: { quoteAll: boolean; trimCells: boolean; newline: '\n' | '\r\n' },
): string {
  const table = parseCsvTable(rawCsv);
  if (table.headers.length === 0) return '';
  const headers = opt.trimCells ? table.headers.map((h) => h.trim()) : table.headers;
  const rows = opt.trimCells ? table.rows.map((r) => r.map((c) => c.trim())) : table.rows;
  return unparseCsvTable(headers, rows, { quotes: opt.quoteAll, newline: opt.newline });
}
