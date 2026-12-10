import { parseCsvTable, unparseCsvTable } from '../../../infrastructure/data/csv-helpers';

export function convertTsvToCsv(rawTsv: string): string {
  const table = parseCsvTable(rawTsv, '\t');
  if (table.headers.length === 0) return '';
  return unparseCsvTable(table.headers, table.rows, { delimiter: ',' });
}
