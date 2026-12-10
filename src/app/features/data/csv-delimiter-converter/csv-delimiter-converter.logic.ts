import { parseCsvTable, unparseCsvTable } from '../../../infrastructure/data/csv-helpers';

export function convertCsvDelimiter(rawCsv: string, targetDelimiter: ',' | ';' | '\t' | '|'): string {
  const table = parseCsvTable(rawCsv);
  if (table.headers.length === 0) return '';
  return unparseCsvTable(table.headers, table.rows, { delimiter: targetDelimiter });
}
