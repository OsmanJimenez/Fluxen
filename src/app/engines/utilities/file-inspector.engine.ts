import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';
import { formatBytes, inspectFileMagic } from '../../core/utilities/file-magic';

export interface FileInspectionEntry {
  readonly fileName: string;
  readonly sizeBytes: number;
  readonly sizeFormatted: string;
  readonly lastModifiedIso: string;
  readonly extension: string;
  readonly declaredMime: string;
  readonly detectedFormatId: string;
  readonly detectedMime: string;
  readonly detectedSignature: string;
  readonly extensionMismatch: boolean;
  readonly headerHex: string;
}

export class FileInspectorEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    if (operationId === 'hex-viewer') {
      const file = context.files[0];
      if (!file) throw new Error('Selecciona un archivo para inspeccionar en hexadecimal.');
      const slice = new Uint8Array(await file.slice(0, 4096).arrayBuffer());
      const lines: string[] = [];
      for (let off = 0; off < slice.length; off += 16) {
        const chunk = slice.slice(off, off + 16);
        const hex = Array.from(chunk, (b) => b.toString(16).padStart(2, '0')).join(' ').padEnd(47, ' ');
        const ascii = Array.from(chunk, (b) => (b >= 32 && b <= 126 ? String.fromCharCode(b) : '.')).join('');
        lines.push(`${off.toString(16).padStart(8, '0')}  ${hex}  |${ascii}|`);
      }
      const dump = lines.join('\n');
      return {
        outputs: [{ blob: new Blob([dump], { type: 'text/plain;charset=utf-8' }), fileName: `${file.name}.hex.txt`, mimeType: 'text/plain' }],
        summary: { Archivo: file.name, BytesMostrados: slice.length, TamañoTotal: formatBytes(file.size) },
        report: { text: dump },
      };
    }

    if (operationId === 'duplicate-files') {
      const seen = new Map<string, string[]>();
      for (const file of context.files) {
        const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
        const hash = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
        const arr = seen.get(hash) ?? [];
        arr.push(file.name);
        seen.set(hash, arr);
      }
      const groups = [...seen.entries()].filter(([, names]) => names.length > 1);
      const text = groups.length
        ? groups.map(([h, names]) => `SHA-256 ${h.slice(0, 16)}…:\n  - ${names.join('\n  - ')}`).join('\n\n')
        : 'No se encontraron archivos duplicados (todos los hashes SHA-256 son únicos).';
      return {
        outputs: [{ blob: new Blob([text], { type: 'text/plain;charset=utf-8' }), fileName: 'duplicados.txt', mimeType: 'text/plain' }],
        summary: { Analizados: context.files.length, GruposDuplicados: groups.length },
        report: { text },
      };
    }

    if (operationId === 'file-compare') {
      if (context.files.length < 2) throw new Error('Selecciona al menos 2 archivos para comparar.');
      const a = new Uint8Array(await context.files[0].arrayBuffer());
      const b = new Uint8Array(await context.files[1].arrayBuffer());
      const minLen = Math.min(a.length, b.length);
      let firstDiff = -1;
      let diffCount = Math.abs(a.length - b.length);
      for (let i = 0; i < minLen; i++) {
        if (a[i] !== b[i]) {
          if (firstDiff === -1) firstDiff = i;
          diffCount++;
        }
      }
      const identical = diffCount === 0;
      const report = identical
        ? `Los archivos son idénticos byte a byte (${a.length} bytes).`
        : `Los archivos difieren.\nArchivo A: ${a.length} bytes\nArchivo B: ${b.length} bytes\nPrimer byte diferente en offset: 0x${Math.max(0, firstDiff).toString(16)}\nTotal de bytes distintos: ${diffCount}`;
      return {
        outputs: [{ blob: new Blob([report], { type: 'text/plain;charset=utf-8' }), fileName: 'comparacion-binaria.txt', mimeType: 'text/plain' }],
        summary: { Idénticos: identical ? 'Sí' : 'No', BytesDistintos: diffCount },
        report: { text: report },
      };
    }

    if (operationId === 'batch-rename') {
      const prefix = String(context.params['prefix'] ?? 'archivo-');
      const outputs = context.files.map((f, idx) => {
        const ext = f.name.includes('.') ? f.name.slice(f.name.lastIndexOf('.')) : '';
        return {
          blob: f,
          fileName: `${prefix}${String(idx + 1).padStart(3, '0')}${ext}`,
          mimeType: f.type || 'application/octet-stream',
        };
      });
      return { outputs, summary: { Renombrados: outputs.length } };
    }

    if (operationId !== 'inspect' && operationId !== 'file-inspector' && operationId !== 'file-type-detector' && operationId !== 'file-size-analyzer' && operationId !== 'folder-inspector') {
      throw new Error(`Operación de inspección no soportada: ${operationId}`);
    }

    const { files, signal, onProgress } = context;
    const entries: FileInspectionEntry[] = [];
    const warnings: string[] = [];

    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
      const file = files[i];
      onProgress({
        mode: 'determinate',
        percent: Math.round(((i + 1) / files.length) * 100),
        stage: `Inspeccionando ${file.name}...`,
      });

      const info = await inspectFileMagic(file);
      if (info.extensionMismatch) {
        warnings.push(
          `"${file.name}" tiene extensión .${info.extension} pero su firma binaria corresponde a ${info.detectedFormatId.toUpperCase()}.`
        );
      }

      entries.push({
        fileName: file.name,
        sizeBytes: info.sizeBytes,
        sizeFormatted: formatBytes(info.sizeBytes),
        lastModifiedIso: new Date(file.lastModified || Date.now()).toISOString(),
        extension: info.extension || '(sin extensión)',
        declaredMime: info.declaredMime,
        detectedFormatId: info.detectedFormatId,
        detectedMime: info.detectedMime,
        detectedSignature: info.detectedSignature,
        extensionMismatch: info.extensionMismatch,
        headerHex: info.headerHex,
      });
    }

    const reportBlob = new Blob([JSON.stringify(entries, null, 2)], {
      type: 'application/json;charset=utf-8',
    });

    return {
      outputs: [
        {
          blob: reportBlob,
          fileName: 'fluxen-inspeccion.json',
          mimeType: 'application/json',
          metadata: { filesInspected: entries.length },
        },
      ],
      warnings,
      report: { kind: 'inspection', entries },
      summary: {
        'Archivos inspeccionados': entries.length,
        'Discrepancias detectadas': warnings.length,
      },
    };
  }
}

