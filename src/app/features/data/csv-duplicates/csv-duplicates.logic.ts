import { parseCsvTable, unparseCsvTable } from '../../../infrastructure/data/csv-helpers';

export function findAndRemoveCsvDuplicates(rawCsv: string): {
  totalRows: number;
  uniqueRows: number;
  duplicateCount: number;
  deduplicatedCsv: string;
} {
  const table = parseCsvTable(rawCsv);
  const seen = new Set<string>();
  const unique: (readonly string[])[] = [];
  let duplicateCount = 0;

  for (const row of table.rows) {
    const key = JSON.stringify(row);
    if (seen.has(key)) duplicateCount++;
    else {
      seen.add(key);
      unique.push(row);
    }
  }
  return {
    totalRows: table.rows.length,
    uniqueRows: unique.length,
    duplicateCount,
    deduplicatedCsv: table.headers.length ? unparseCsvTable(table.headers, unique) : '',
  };
}
