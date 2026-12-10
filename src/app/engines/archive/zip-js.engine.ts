import { BlobReader, BlobWriter, ZipReader, ZipWriter } from '@zip.js/zip.js';
import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineOutputFile,
  EngineResult,
} from '../../core/models/engine.model';
import { isSafeArchivePath, sanitizeFileName } from '../../core/utilities/file-magic';

const MAX_EXTRACT_ENTRIES = 500;
const MAX_EXTRACT_TOTAL_BYTES = 512 * 1024 * 1024; // 512 MB bomb guard

export class ZipJsEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    if (operationId === 'create-zip' || operationId === 'zip-tool') {
      return this.createZip(context);
    }
    if (operationId === 'extract-zip' || operationId === 'zip-browser') {
      return this.extractZip(context);
    }
    throw new Error(`Operación de compresión no soportada: ${operationId}`);
  }

  private async createZip(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const level = Math.min(9, Math.max(0, Number(params['level'] ?? 6)));
    const rawName = String(params['archiveName'] ?? 'fluxen-archivo.zip').trim();
    const fileName = sanitizeFileName(rawName.endsWith('.zip') ? rawName : `${rawName}.zip`);

    const writer = new ZipWriter(new BlobWriter('application/zip'), { level });
    const usedNames = new Set<string>();

    try {
      for (let i = 0; i < files.length; i++) {
        if (signal.aborted) {
          throw new DOMException('Operación cancelada.', 'AbortError');
        }
        const file = files[i];
        onProgress({
          mode: 'determinate',
          percent: Math.round((i / files.length) * 90),
          stage: `Añadiendo ${file.name} (${i + 1}/${files.length})...`,
        });

        let entryName = sanitizeFileName(file.name);
        let suffix = 1;
        while (usedNames.has(entryName)) {
          entryName = `${suffix++}-${sanitizeFileName(file.name)}`;
        }
        usedNames.add(entryName);

        await writer.add(entryName, new BlobReader(file), { level });
      }
      const zipBlob = await writer.close();
      onProgress({ mode: 'determinate', percent: 100, stage: 'Archivo ZIP generado' });

      const totalIn = files.reduce((s, f) => s + f.size, 0);
      const ratio = totalIn > 0 ? Math.round(((totalIn - zipBlob.size) / totalIn) * 100) : 0;

      return {
        outputs: [
          {
            blob: zipBlob,
            fileName,
            mimeType: 'application/zip',
            metadata: { entryCount: files.length, compressionLevel: level },
          },
        ],
        summary: {
          'Archivos empaquetados': files.length,
          'Nivel de compresión': level,
          'Ahorro': ratio >= 0 ? `${ratio}%` : `+${Math.abs(ratio)}%`,
        },
      };
    } catch (err) {
      await writer.close().catch(() => undefined);
      throw err;
    }
  }

  private async extractZip(context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const zipFile = files[0];
    const selectedPaths = Array.isArray(params['selectedPaths'])
      ? new Set(params['selectedPaths'] as string[])
      : null;
    const reader = new ZipReader(new BlobReader(zipFile));
    const outputs: EngineOutputFile[] = [];
    const warnings: string[] = [];

    try {
      const entries = await reader.getEntries();
      const allFileEntries = entries.filter((e) => !e.directory);
      const fileEntries =
        selectedPaths && selectedPaths.size > 0
          ? allFileEntries.filter((e) => selectedPaths.has(e.filename))
          : allFileEntries;

      if (fileEntries.length > MAX_EXTRACT_ENTRIES) {
        throw new Error(
          `El ZIP contiene ${fileEntries.length} archivos, superando el límite de seguridad de ${MAX_EXTRACT_ENTRIES} entradas.`
        );
      }

      let extractedBytes = 0;

      for (let i = 0; i < fileEntries.length; i++) {
        if (signal.aborted) {
          throw new DOMException('Operación cancelada.', 'AbortError');
        }
        const entry = fileEntries[i];
        onProgress({
          mode: 'determinate',
          percent: Math.round(((i + 1) / Math.max(1, fileEntries.length)) * 100),
          stage: `Extrayendo ${entry.filename}...`,
        });

        if (!isSafeArchivePath(entry.filename)) {
          warnings.push(`Ruta insegura omitida (protección Zip-Slip): ${entry.filename}`);
          continue;
        }

        if (entry.uncompressedSize > MAX_EXTRACT_TOTAL_BYTES || extractedBytes + entry.uncompressedSize > MAX_EXTRACT_TOTAL_BYTES) {
          throw new Error('Se detuvo la extracción: el tamaño descomprimido supera el límite de seguridad de 512 MB.');
        }

        if (!entry.getData) continue;
        const blob = await entry.getData(new BlobWriter());
        extractedBytes += blob.size;

        if (extractedBytes > MAX_EXTRACT_TOTAL_BYTES) {
          throw new Error('Se detuvo la extracción por protección contra bombas de descompresión.');
        }

        const leafName = entry.filename.split('/').pop() || entry.filename;
        outputs.push({
          blob,
          fileName: sanitizeFileName(leafName),
          mimeType: blob.type || 'application/octet-stream',
          metadata: { archivePath: entry.filename },
        });
      }

      return {
        outputs,
        warnings,
        summary: {
          'Archivos extraídos': outputs.length,
          'Rutas bloqueadas': warnings.length,
        },
      };
    } finally {
      await reader.close();
    }
  }
}

