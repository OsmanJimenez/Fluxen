import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineResult,
} from '../../core/models/engine.model';

export interface FileHashEntry {
  readonly fileName: string;
  readonly sizeBytes: number;
  readonly algorithm: string;
  readonly digestHex: string;
  readonly matchesExpected: boolean | null;
}

export class WebCryptoEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    if (operationId !== 'hash') {
      throw new Error(`Operación criptográfica no soportada: ${operationId}`);
    }
    if (typeof crypto === 'undefined' || !crypto.subtle) {
      throw new Error('Web Crypto API no está disponible en este contexto (se requiere HTTPS o localhost).');
    }

    const { files, params, signal, onProgress } = context;
    const algorithm = String(params['algorithm'] ?? 'SHA-256');
    const expected = String(params['expectedHash'] ?? '').trim().toLowerCase();
    const entries: FileHashEntry[] = [];

    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
      const file = files[i];
      onProgress({
        mode: 'determinate',
        percent: Math.round(((i + 1) / files.length) * 100),
        stage: `Calculando ${algorithm} para ${file.name}...`,
      });

      const buffer = await file.arrayBuffer();
      const digest = await crypto.subtle.digest(algorithm, buffer);
      const hex = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');

      entries.push({
        fileName: file.name,
        sizeBytes: file.size,
        algorithm,
        digestHex: hex,
        matchesExpected: expected ? hex === expected : null,
      });
    }

    const jsonBlob = new Blob([JSON.stringify(entries, null, 2)], {
      type: 'application/json;charset=utf-8',
    });

    return {
      outputs: [
        {
          blob: jsonBlob,
          fileName: `fluxen-hashes-${algorithm.toLowerCase()}.json`,
          mimeType: 'application/json',
          metadata: { count: entries.length, algorithm },
        },
      ],
      report: { kind: 'hashes', entries },
      summary: {
        'Algoritmo': algorithm,
        'Archivos analizados': entries.length,
      },
    };
  }
}

