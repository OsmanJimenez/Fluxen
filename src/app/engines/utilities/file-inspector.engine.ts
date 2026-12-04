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
    if (operationId !== 'inspect') {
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

