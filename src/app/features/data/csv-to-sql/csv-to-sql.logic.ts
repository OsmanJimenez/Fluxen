import { inferColumnKind, parseCsvTable } from '../../../infrastructure/data/csv-helpers';

function sqlLiteral(val: string, kind: 'number' | 'boolean' | 'date' | 'string'): string {
  const t = val.trim();
  if (t === '') return 'NULL';
  if (kind === 'number' && /^-?\d+(\.\d+)?$/.test(t)) return t;
  if (kind === 'boolean') return /^(true|yes|1)$/i.test(t) ? 'TRUE' : 'FALSE';
  return `'${val.replace(/'/g, "''")}'`;
}

export function convertCsvToSql(rawCsv: string, tableName = 'items', includeCreate = true): string {
  const table = parseCsvTable(rawCsv);
  if (table.headers.length === 0) return '';
  const safeTable = tableName.replace(/[^a-zA-Z0-9_]/g, '_') || 'items';
  const cols = table.headers.map((h, i) => h.trim().replace(/[^a-zA-Z0-9_]/g, '_') || `col_${i + 1}`);
  const kinds = cols.map((_, idx) => inferColumnKind(table.rows.map((r) => r[idx] ?? '')));

  const lines: string[] = [];
  if (includeCreate) {
    const colDefs = cols.map((c, i) => {
      const sqlType = kinds[i] === 'number' ? 'NUMERIC' : kinds[i] === 'boolean' ? 'BOOLEAN' : 'TEXT';
      return `  ${c} ${sqlType}`;
    });
    lines.push(`CREATE TABLE ${safeTable} (\n${colDefs.join(',\n')}\n);`, '');
  }

  for (const row of table.rows) {
    const vals = cols.map((_, i) => sqlLiteral(row[i] ?? '', kinds[i]));
    lines.push(`INSERT INTO ${safeTable} (${cols.join(', ')}) VALUES (${vals.join(', ')});`);
  }
  return lines.join('\n');
}
