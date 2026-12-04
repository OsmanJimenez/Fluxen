import { BlobReader, TextWriter, ZipReader } from '@zip.js/zip.js';
import Papa from 'papaparse';
import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineOutputFile,
  EngineResult,
} from '../../core/models/engine.model';
import { sanitizeFileName } from '../../core/utilities/file-magic';

export interface ParsedXlsxSheet {
  readonly name: string;
  readonly rows: readonly (readonly string[])[];
}

function columnLettersToIndex(letters: string): number {
  let idx = 0;
  for (let i = 0; i < letters.length; i++) {
    idx = idx * 26 + (letters.charCodeAt(i) - 64);
  }
  return Math.max(0, idx - 1);
}

function parseSharedStrings(xml: string): string[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, 'application/xml');
  const siNodes = Array.from(doc.getElementsByTagName('*')).filter((el) => el.localName === 'si');
  return siNodes.map((si) => {
    const tNodes = Array.from(si.getElementsByTagName('*')).filter((el) => el.localName === 't');
    return tNodes.map((t) => t.textContent ?? '').join('');
  });
}

function parseWorksheetXml(xml: string, sharedStrings: readonly string[]): string[][] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, 'application/xml');
  const rowNodes = Array.from(doc.getElementsByTagName('*')).filter((el) => el.localName === 'row');
  const rows: string[][] = [];

  for (const rowNode of rowNodes) {
    const cellNodes = Array.from(rowNode.children).filter((el) => el.localName === 'c');
    const rowValues: string[] = [];

    for (const cell of cellNodes) {
      const ref = cell.getAttribute('r') ?? '';
      const colMatch = ref.match(/^([A-Z]+)/i);
      const colIdx = colMatch ? columnLettersToIndex(colMatch[1].toUpperCase()) : rowValues.length;
      const cellType = cell.getAttribute('t') ?? '';

      let value = '';
      if (cellType === 'inlineStr') {
        const tNodes = Array.from(cell.getElementsByTagName('*')).filter((el) => el.localName === 't');
        value = tNodes.map((t) => t.textContent ?? '').join('');
      } else {
        const vNode = Array.from(cell.children).find((el) => el.localName === 'v');
        const raw = vNode?.textContent ?? '';
        if (cellType === 's') {
          const sIdx = Number.parseInt(raw, 10);
          value = Number.isFinite(sIdx) ? (sharedStrings[sIdx] ?? '') : '';
        } else if (cellType === 'b') {
          value = raw === '1' ? 'TRUE' : 'FALSE';
        } else {
          value = raw;
        }
      }

      while (rowValues.length < colIdx) {
        rowValues.push('');
      }
      rowValues[colIdx] = value;
    }

    rows.push(rowValues);
  }

  return rows;
}

export async function extractXlsxSheets(file: File): Promise<ParsedXlsxSheet[]> {
  const reader = new ZipReader(new BlobReader(file));
  try {
    const entries = await reader.getEntries();
    const textEntries = new Map<string, string>();

    for (const entry of entries) {
      if (
        !entry.directory &&
        entry.getData &&
        (entry.filename === 'xl/sharedStrings.xml' ||
          entry.filename === 'xl/workbook.xml' ||
          /^xl\/worksheets\/sheet\d+\.xml$/i.test(entry.filename))
      ) {
        textEntries.set(entry.filename, await entry.getData(new TextWriter()));
      }
    }

    const sharedStringsXml = textEntries.get('xl/sharedStrings.xml');
    const sharedStrings = sharedStringsXml ? parseSharedStrings(sharedStringsXml) : [];

    const sheetNames: string[] = [];
    const workbookXml = textEntries.get('xl/workbook.xml');
    if (workbookXml) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(workbookXml, 'application/xml');
      const nodes = Array.from(doc.getElementsByTagName('*')).filter((el) => el.localName === 'sheet');
      for (const node of nodes) {
        const name = node.getAttribute('name');
        if (name) sheetNames.push(name);
      }
    }

    const sheetPaths = Array.from(textEntries.keys())
      .filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(k))
      .sort((a, b) => {
        const na = Number.parseInt(a.match(/sheet(\d+)/i)?.[1] ?? '0', 10);
        const nb = Number.parseInt(b.match(/sheet(\d+)/i)?.[1] ?? '0', 10);
        return na - nb;
      });

    return sheetPaths.map((path, idx) => ({
      name: sheetNames[idx] ?? `Hoja ${idx + 1}`,
      rows: parseWorksheetXml(textEntries.get(path) ?? '', sharedStrings),
    }));
  } finally {
    await reader.close();
  }
}

export class OoxmlCsvEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    if (operationId !== 'xlsx-to-csv') {
      throw new Error(`Operación XLSX no soportada: ${operationId}`);
    }

    const { files, params, signal, onProgress } = context;
    const sheetMode = String(params['sheetMode'] ?? 'all');
    const selectedSheetName = String(params['selectedSheetName'] ?? '').trim();
    const delimiter = String(params['delimiter'] ?? ',');
    const outputs: EngineOutputFile[] = [];

    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
      const file = files[i];
      onProgress({
        mode: 'determinate',
        percent: Math.round(((i + 1) / files.length) * 100),
        stage: `Leyendo hojas de ${file.name}...`,
      });

      const sheets = await extractXlsxSheets(file);
      if (sheets.length === 0) {
        throw new Error(`El archivo "${file.name}" no contiene hojas de cálculo XLSX válidas.`);
      }

      const matchedSheet = selectedSheetName
        ? sheets.find((s) => s.name === selectedSheetName)
        : undefined;
      const selected =
        sheetMode === 'selected' && matchedSheet
          ? [matchedSheet]
          : sheetMode === 'first'
            ? [sheets[0]]
            : sheets;
      const baseName = sanitizeFileName(file.name.replace(/\.xlsx$/i, ''));

      for (const sheet of selected) {
        const csvText = Papa.unparse(sheet.rows as string[][], { delimiter });
        const suffix = selected.length > 1 ? `-${sanitizeFileName(sheet.name)}` : '';
        outputs.push({
          blob: new Blob([csvText], { type: 'text/csv;charset=utf-8' }),
          fileName: `${baseName}${suffix}.csv`,
          mimeType: 'text/csv',
          metadata: { sheet: sheet.name, rows: sheet.rows.length },
        });
      }
    }

    return {
      outputs,
      summary: {
        'Archivos CSV generados': outputs.length,
      },
    };
  }
}

