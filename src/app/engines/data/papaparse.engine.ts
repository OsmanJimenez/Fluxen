import Papa from 'papaparse';
import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineOutputFile,
  EngineResult,
} from '../../core/models/engine.model';
import { replaceFileExtension } from '../../core/utilities/file-magic';

export class PapaParseEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    if (operationId === 'csv-to-json') {
      return this.csvToJson(context);
    }
    if (operationId === 'json-to-csv') {
      return this.jsonToCsv(context);
    }
    throw new Error(`Operación de datos no soportada: ${operationId}`);
  }

  private async csvToJson(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const hasHeader = params['hasHeader'] !== false;
    const dynamicTyping = params['dynamicTyping'] !== false;
    const pretty = params['pretty'] !== false;
    const outputs: EngineOutputFile[] = [];
    let totalRows = 0;

    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
      const file = files[i];
      onProgress({
        mode: 'determinate',
        percent: Math.round(((i + 1) / files.length) * 100),
        stage: `Convirtiendo ${file.name} a JSON...`,
      });

      const text = await file.text();
      const parsed = Papa.parse<unknown>(text, {
        header: hasHeader,
        dynamicTyping,
        skipEmptyLines: true,
      });

      if (parsed.errors.length > 0 && parsed.data.length === 0) {
        throw new Error(`Error al analizar CSV "${file.name}": ${parsed.errors[0].message}`);
      }

      totalRows += parsed.data.length;
      const jsonText = JSON.stringify(parsed.data, null, pretty ? 2 : 0);
      outputs.push({
        blob: new Blob([jsonText], { type: 'application/json;charset=utf-8' }),
        fileName: replaceFileExtension(file.name, 'json'),
        mimeType: 'application/json',
        metadata: { rows: parsed.data.length },
      });
    }

    return {
      outputs,
      summary: {
        'Archivos convertidos': outputs.length,
        'Filas totales': totalRows,
      },
    };
  }

  private async jsonToCsv(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const delimiter = String(params['delimiter'] ?? ',');
    const outputs: EngineOutputFile[] = [];
    let totalRows = 0;

    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
      const file = files[i];
      onProgress({
        mode: 'determinate',
        percent: Math.round(((i + 1) / files.length) * 100),
        stage: `Convirtiendo ${file.name} a CSV...`,
      });

      let parsed: unknown;
      try {
        parsed = JSON.parse(await file.text());
      } catch {
        throw new Error(`El archivo "${file.name}" no contiene JSON válido.`);
      }

      const rawRows: unknown[] = Array.isArray(parsed)
        ? parsed
        : parsed && typeof parsed === 'object'
          ? [parsed]
          : [];

      if (rawRows.length === 0) {
        throw new Error(`El archivo "${file.name}" no contiene objetos convertibles a CSV.`);
      }

      const normalized = rawRows.map((row) => {
        if (row && typeof row === 'object' && !Array.isArray(row)) {
          const flat: Record<string, string | number | boolean | null> = {};
          for (const [k, v] of Object.entries(row as Record<string, unknown>)) {
            if (v === null || v === undefined) {
              flat[k] = '';
            } else if (typeof v === 'object') {
              flat[k] = JSON.stringify(v);
            } else {
              flat[k] = v as string | number | boolean;
            }
          }
          return flat;
        }
        return { value: String(row) };
      });

      totalRows += normalized.length;
      const csvText = Papa.unparse(normalized, { delimiter });
      outputs.push({
        blob: new Blob([csvText], { type: 'text/csv;charset=utf-8' }),
        fileName: replaceFileExtension(file.name, 'csv'),
        mimeType: 'text/csv',
        metadata: { rows: normalized.length },
      });
    }

    return {
      outputs,
      summary: {
        'Archivos convertidos': outputs.length,
        'Filas exportadas': totalRows,
      },
    };
  }
}

