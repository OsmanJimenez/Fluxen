import Papa from 'papaparse';

export interface ParsedCsvTable {
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
  readonly delimiter: string;
  readonly errors: readonly { row?: number; message: string }[];
}

export function parseCsvTable(raw: string, delimiter?: string): ParsedCsvTable {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { headers: [], rows: [], delimiter: delimiter ?? ',', errors: [] };
  }
  const parsed = Papa.parse<string[]>(trimmed, {
    delimiter: delimiter || undefined,
    skipEmptyLines: true,
  });
  const matrix = (parsed.data ?? []).map((row) => row.map((cell) => String(cell ?? '')));
  const headers = matrix[0] ?? [];
  const rows = matrix.slice(1);
  return {
    headers,
    rows,
    delimiter: parsed.meta.delimiter || delimiter || ',',
    errors: (parsed.errors ?? []).map((e) => ({ row: e.row, message: e.message })),
  };
}

export function unparseCsvTable(
  headers: readonly string[],
  rows: readonly (readonly string[])[],
  options: { delimiter?: string; quotes?: boolean; newline?: '\n' | '\r\n' } = {},
): string {
  const data = [headers.slice(), ...rows.map((r) => r.slice())];
  return Papa.unparse(data, {
    delimiter: options.delimiter ?? ',',
    quotes: options.quotes ?? false,
    newline: options.newline ?? '\n',
  });
}

export function parseNumberDataset(raw: string): number[] {
  const tokens = raw
    .split(/[\s,;]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  const nums: number[] = [];
  for (const t of tokens) {
    const n = Number(t);
    if (!Number.isFinite(n)) {
      throw new Error(`Valor no numérico detectado: "${t}".`);
    }
    nums.push(n);
  }
  if (nums.length === 0) {
    throw new Error('Ingresa al menos un número separado por comas, espacios o saltos de línea.');
  }
  return nums;
}

export function computePercentile(sortedAsc: readonly number[], p: number): number {
  if (sortedAsc.length === 0) return 0;
  if (sortedAsc.length === 1) return sortedAsc[0];
  const clamped = Math.max(0, Math.min(100, p));
  const pos = (clamped / 100) * (sortedAsc.length - 1);
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return sortedAsc[lo];
  const weight = pos - lo;
  return sortedAsc[lo] * (1 - weight) + sortedAsc[hi] * weight;
}

export function inferColumnKind(values: readonly string[]): 'number' | 'boolean' | 'date' | 'string' {
  const nonEmpty = values.map((v) => v.trim()).filter(Boolean);
  if (nonEmpty.length === 0) return 'string';
  if (nonEmpty.every((v) => /^-?\d+(\.\d+)?$/.test(v))) return 'number';
  if (nonEmpty.every((v) => /^(true|false|yes|no|0|1)$/i.test(v))) return 'boolean';
  if (nonEmpty.every((v) => /^\d{4}-\d{2}-\d{2}/.test(v))) return 'date';
  return 'string';
}
