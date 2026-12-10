import { parseCsvTable } from '../../../infrastructure/data/csv-helpers';

function coerceValue(val: string): unknown {
  const t = val.trim();
  if (t === '') return '';
  if (t === 'true') return true;
  if (t === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  return val;
}

export function convertCsvToJson(rawCsv: string, autoType = true): string {
  const table = parseCsvTable(rawCsv);
  if (table.headers.length === 0) return '[]';
  const records = table.rows.map((row) => {
    const obj: Record<string, unknown> = {};
    table.headers.forEach((h, i) => {
      const key = h.trim() || `col_${i + 1}`;
      const raw = row[i] ?? '';
      obj[key] = autoType ? coerceValue(raw) : raw;
    });
    return obj;
  });
  return JSON.stringify(records, null, 2);
}
