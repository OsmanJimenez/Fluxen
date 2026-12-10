import Papa from 'papaparse';
import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

export interface DataStudioOutput {
  readonly text: string;
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
  readonly stats: Readonly<Record<string, string | number>>;
  readonly fileName: string;
  readonly mimeType: string;
}

function sanitizeFormulaCell(val: string): string {
  return /^[=+\-@]/.test(val) ? `'${val}` : val;
}

function parseCsvTable(raw: string, delimiter?: string): { headers: string[]; rows: string[][] } {
  const parsed = Papa.parse<string[]>(raw.trim(), {
    delimiter: delimiter || undefined,
    skipEmptyLines: true,
  });
  const data = parsed.data as string[][];
  if (data.length === 0) return { headers: [], rows: [] };
  const headers = data[0].map((h, i) => h?.trim() || `col_${i + 1}`);
  const rows = data.slice(1).map((r) => headers.map((_, i) => String(r[i] ?? '')));
  return { headers, rows };
}

function unparseSafe(headers: string[], rows: string[][], delimiter = ','): string {
  const safeRows = rows.map((r) => r.map((c) => sanitizeFormulaCell(c)));
  return Papa.unparse([headers, ...safeRows], { delimiter });
}

export function runDataStudioOperation(
  operationId: string,
  input: string,
  params: Readonly<Record<string, unknown>> = {}
): DataStudioOutput {
  if (operationId === 'mock-data-generator' || operationId === 'mock-csv') {
    const count = Math.min(200, Math.max(1, Number(params['rows'] ?? 15)));
    const names = ['Sofía Gómez', 'Mateo Silva', 'Valentina Ruiz', 'Santiago Mora', 'Lucía Vargas', 'Andrés Castro'];
    const cities = ['Bogotá', 'Medellín', 'Madrid', 'Ciudad de México', 'Buenos Aires', 'Lima'];
    const roles = ['Frontend', 'Backend', 'UX Designer', 'Data Engineer', 'QA Lead', 'Product Owner'];
    const headers = ['id', 'nombre', 'correo', 'ciudad', 'rol', 'activo'];
    const rows = Array.from({ length: count }, (_, i) => {
      const name = names[i % names.length];
      const slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '.');
      return [String(i + 1), name, `${slug}${i + 1}@ejemplo.dev`, cities[i % cities.length], roles[i % roles.length], i % 3 === 0 ? 'false' : 'true'];
    });
    const isJson = operationId === 'mock-data-generator' && params['format'] === 'json';
    const text = isJson
      ? JSON.stringify(rows.map((r) => Object.fromEntries(headers.map((h, idx) => [h, r[idx]]))), null, 2)
      : unparseSafe(headers, rows);
    return {
      text,
      headers,
      rows,
      stats: { Filas: rows.length, Columnas: headers.length },
      fileName: isJson ? 'mock-data.json' : 'mock-data.csv',
      mimeType: isJson ? 'application/json' : 'text/csv',
    };
  }

  const { headers, rows } = parseCsvTable(input, params['delimiter'] ? String(params['delimiter']) : undefined);

  switch (operationId) {
    case 'csv-analyzer':
    case 'csv-validator': {
      const missing = rows.reduce((acc, r) => acc + r.filter((c) => !c.trim()).length, 0);
      const summaryLines = headers.map((h, colIdx) => {
        const vals = rows.map((r) => r[colIdx]);
        const nonEmpty = vals.filter((v) => v.trim() !== '');
        const unique = new Set(nonEmpty).size;
        const nums = nonEmpty.map(Number).filter((n) => Number.isFinite(n));
        const extra = nums.length === nonEmpty.length && nums.length > 0
          ? ` | min=${Math.min(...nums)}, max=${Math.max(...nums)}, avg=${(nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2)}`
          : '';
        return `• ${h}: ${nonEmpty.length}/${rows.length} completos, ${unique} únicos${extra}`;
      });
      return {
        text: summaryLines.join('\n'),
        headers,
        rows,
        stats: { Filas: rows.length, Columnas: headers.length, CeldasVacías: missing },
        fileName: 'csv-report.txt',
        mimeType: 'text/plain',
      };
    }
    case 'csv-duplicates': {
      const seen = new Set<string>();
      const uniqueRows = rows.filter((r) => {
        const key = r.join('\u0000');
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      return {
        text: unparseSafe(headers, uniqueRows),
        headers,
        rows: uniqueRows,
        stats: { Originales: rows.length, Únicas: uniqueRows.length, Eliminadas: rows.length - uniqueRows.length },
        fileName: 'deduplicated.csv',
        mimeType: 'text/csv',
      };
    }
    case 'csv-cleaner':
    case 'csv-missing': {
      const fill = String(params['fillValue'] ?? 'N/A');
      const cleaned = rows.map((r) => r.map((c) => (c.trim() ? c.trim() : fill)));
      return {
        text: unparseSafe(headers, cleaned),
        headers,
        rows: cleaned,
        stats: { Filas: cleaned.length, Columnas: headers.length },
        fileName: 'cleaned.csv',
        mimeType: 'text/csv',
      };
    }
    case 'csv-sort-filter': {
      const col = Math.max(0, Math.min(headers.length - 1, Number(params['columnIndex'] ?? 0)));
      const filter = String(params['filter'] ?? '').trim().toLowerCase();
      const filtered = filter ? rows.filter((r) => r.some((c) => c.toLowerCase().includes(filter))) : [...rows];
      filtered.sort((a, b) => (a[col] ?? '').localeCompare(b[col] ?? '', undefined, { numeric: true }));
      return {
        text: unparseSafe(headers, filtered),
        headers,
        rows: filtered,
        stats: { Coincidencias: filtered.length },
        fileName: 'filtered.csv',
        mimeType: 'text/csv',
      };
    }
    case 'csv-to-tsv':
      return { text: unparseSafe(headers, rows, '\t'), headers, rows, stats: { Filas: rows.length }, fileName: 'output.tsv', mimeType: 'text/tab-separated-values' };
    case 'tsv-to-csv':
    case 'csv-delimiter-converter': {
      const targetDelim = String(params['targetDelimiter'] ?? ',');
      return { text: unparseSafe(headers, rows, targetDelim), headers, rows, stats: { Filas: rows.length }, fileName: 'converted.csv', mimeType: 'text/csv' };
    }
    case 'csv-to-sql': {
      const table = String(params['tableName'] ?? 'datos').replace(/[^a-zA-Z0-9_]/g, '');
      const stmts = rows.map(
        (r) => `INSERT INTO ${table} (${headers.join(', ')}) VALUES (${r.map((c) => `'${c.replace(/'/g, "''")}'`).join(', ')});`
      );
      return { text: stmts.join('\n'), headers, rows, stats: { Sentencias: stmts.length }, fileName: `${table}.sql`, mimeType: 'text/sql' };
    }
    case 'csv-split-column': {
      const col = Math.max(0, Math.min(headers.length - 1, Number(params['columnIndex'] ?? 0)));
      const sep = String(params['splitSeparator'] ?? ' ');
      const newHeaders = [...headers.slice(0, col), `${headers[col]}_1`, `${headers[col]}_2`, ...headers.slice(col + 1)];
      const newRows = rows.map((r) => {
        const parts = (r[col] ?? '').split(sep);
        const first = parts[0] ?? '';
        const rest = parts.slice(1).join(sep);
        return [...r.slice(0, col), first, rest, ...r.slice(col + 1)];
      });
      return { text: unparseSafe(newHeaders, newRows), headers: newHeaders, rows: newRows, stats: { Columnas: newHeaders.length }, fileName: 'split-columns.csv', mimeType: 'text/csv' };
    }
    case 'csv-merge-columns': {
      if (headers.length < 2) throw new Error('Se necesitan al menos 2 columnas para combinar.');
      const sep = String(params['mergeSeparator'] ?? ' ');
      const newHeaders = [`${headers[0]}_${headers[1]}`, ...headers.slice(2)];
      const newRows = rows.map((r) => [`${r[0] ?? ''}${sep}${r[1] ?? ''}`.trim(), ...r.slice(2)]);
      return { text: unparseSafe(newHeaders, newRows), headers: newHeaders, rows: newRows, stats: { Columnas: newHeaders.length }, fileName: 'merged-columns.csv', mimeType: 'text/csv' };
    }
    case 'csv-chart': {
      const labelIdx = 0;
      const valIdx = Math.min(headers.length - 1, 1);
      const pts = rows.slice(0, 12).map((r) => ({ label: r[labelIdx] ?? '', val: Math.max(0, Number(r[valIdx]) || 0) }));
      const maxVal = Math.max(1, ...pts.map((p) => p.val));
      const bars = pts
        .map((p, i) => {
          const h = Math.round((p.val / maxVal) * 140);
          return `<rect x="${20 + i * 38}" y="${165 - h}" width="26" height="${h}" rx="4" fill="#2563eb"/><text x="${33 + i * 38}" y="184" text-anchor="middle" font-size="9" fill="#475569">${p.label.slice(0, 6)}</text>`;
        })
        .join('');
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.max(300, 40 + pts.length * 38)} 200">${bars}</svg>`;
      return { text: svg, headers, rows, stats: { Barras: pts.length, Máximo: maxVal }, fileName: 'csv-chart.svg', mimeType: 'image/svg+xml' };
    }
    case 'csv-studio':
    case 'csv-formatter':
      return {
        text: unparseSafe(headers, rows),
        headers,
        rows,
        stats: { Filas: rows.length, Columnas: headers.length },
        fileName: `${operationId}.csv`,
        mimeType: 'text/csv',
      };
    default:
      throw new Error(`Operación de datos no soportada: ${operationId}`);
  }
}

export class DataStudioEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    context.onProgress({ mode: 'indeterminate', stage: 'Procesando datos tabulares...' });
    let input = String(context.params['input'] ?? '');
    if (!input && context.files.length > 0) {
      input = await context.files[0].text();
    }
    const res = runDataStudioOperation(operationId, input, context.params);
    return {
      outputs: [
        {
          blob: new Blob([res.text], { type: `${res.mimeType};charset=utf-8` }),
          fileName: res.fileName,
          mimeType: res.mimeType,
        },
      ],
      summary: res.stats,
      report: res,
    };
  }
}
