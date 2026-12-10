import { parseCsvTable, unparseCsvTable } from '../../../infrastructure/data/csv-helpers';

export function cleanCsvDataset(
  rawCsv: string,
  opt: { trimCells: boolean; removeDuplicates: boolean; snakeCaseHeaders: boolean },
): { output: string; originalRows: number; cleanedRows: number } {
  const table = parseCsvTable(rawCsv);
  const headers = table.headers.map((h) => {
    const t = opt.trimCells ? h.trim() : h;
    return opt.snakeCaseHeaders ? t.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') : t;
  });

  const seen = new Set<string>();
  const rows: string[][] = [];
  for (const r of table.rows) {
    const cleaned = r.map((c) => (opt.trimCells ? c.trim() : c));
    if (cleaned.every((c) => c === '')) continue;
    const key = JSON.stringify(cleaned);
    if (opt.removeDuplicates && seen.has(key)) continue;
    seen.add(key);
    rows.push(cleaned);
  }
  return { output: unparseCsvTable(headers, rows), originalRows: table.rows.length, cleanedRows: rows.length };
}
