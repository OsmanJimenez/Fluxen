import { unparseCsvTable } from '../../../infrastructure/data/csv-helpers';

export function convertJsonArrayToCsv(rawJson: string): string {
  const parsed = JSON.parse(rawJson);
  const arr = Array.isArray(parsed) ? parsed : [parsed];
  if (arr.length === 0) return '';
  const headerSet = new Set<string>();
  for (const item of arr) {
    if (item && typeof item === 'object' && !Array.isArray(item)) {
      for (const k of Object.keys(item as Record<string, unknown>)) headerSet.add(k);
    }
  }
  const headers = Array.from(headerSet);
  if (headers.length === 0) throw new Error('Se espera un arreglo de objetos JSON con propiedades.');
  const rows = arr.map((item) => {
    const rec = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
    return headers.map((h) => {
      const v = rec[h];
      if (v === undefined || v === null) return '';
      return typeof v === 'object' ? JSON.stringify(v) : String(v);
    });
  });
  return unparseCsvTable(headers, rows);
}
