import { parseCsvTable } from '../../../infrastructure/data/csv-helpers';

export interface CsvValidationIssue {
  readonly row: number;
  readonly severity: 'error' | 'warning';
  readonly message: string;
}

export function validateCsvSyntax(rawCsv: string): { valid: boolean; rowCount: number; issues: readonly CsvValidationIssue[] } {
  const table = parseCsvTable(rawCsv);
  const issues: CsvValidationIssue[] = [];

  for (const err of table.errors) {
    issues.push({ row: (err.row ?? 0) + 1, severity: 'error', message: err.message });
  }

  const seenHeaders = new Set<string>();
  table.headers.forEach((h, idx) => {
    const clean = h.trim();
    if (!clean) issues.push({ row: 1, severity: 'warning', message: `Encabezado vacío en columna ${idx + 1}.` });
    else if (seenHeaders.has(clean.toLowerCase())) issues.push({ row: 1, severity: 'warning', message: `Encabezado duplicado: "${clean}".` });
    seenHeaders.add(clean.toLowerCase());
  });

  const expectedCols = table.headers.length;
  table.rows.forEach((r, idx) => {
    if (r.length !== expectedCols) {
      issues.push({
        row: idx + 2,
        severity: 'error',
        message: `Fila desalineada: se esperaban ${expectedCols} columnas y se encontraron ${r.length}.`,
      });
    }
  });

  return {
    valid: issues.every((i) => i.severity !== 'error'),
    rowCount: table.rows.length,
    issues,
  };
}
