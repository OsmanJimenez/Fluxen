import {
  extractZipEntryBlob,
  listZipEntries,
  ZipArchiveEntryMeta,
} from '../../../infrastructure/archives/zip-reader';
import { createZipBlob } from '../../../infrastructure/archives/zip-builder';

export interface ZipExtractionSummary {
  readonly totalFiles: number;
  readonly totalUncompressedBytes: number;
  readonly totalCompressedBytes: number;
  readonly compressionRatioPercent: number;
}

export async function loadZipArchiveEntries(file: File): Promise<ZipArchiveEntryMeta[]> {
  const entries = await listZipEntries(file);
  return entries.filter((entry) => !entry.directory);
}

export function filterZipEntries(
  entries: readonly ZipArchiveEntryMeta[],
  query: string,
): ZipArchiveEntryMeta[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [...entries];
  return entries.filter((e) => e.filename.toLowerCase().includes(trimmed));
}

export function summarizeZipEntries(entries: readonly ZipArchiveEntryMeta[]): ZipExtractionSummary {
  const totalUncompressedBytes = entries.reduce((acc, e) => acc + e.uncompressedSize, 0);
  const totalCompressedBytes = entries.reduce((acc, e) => acc + e.compressedSize, 0);
  const ratio =
    totalUncompressedBytes > 0
      ? Math.max(0, Math.round((1 - totalCompressedBytes / totalUncompressedBytes) * 100))
      : 0;
  return {
    totalFiles: entries.length,
    totalUncompressedBytes,
    totalCompressedBytes,
    compressionRatioPercent: ratio,
  };
}

export async function extractEntryFromArchive(
  zipFile: File,
  entryFilename: string,
): Promise<{ blob: Blob; downloadName: string }> {
  const blob = await extractZipEntryBlob(zipFile, entryFilename);
  const segments = entryFilename.split('/').filter(Boolean);
  const downloadName = segments[segments.length - 1] || 'extracted.bin';
  return { blob, downloadName };
}

export async function repackSelectedEntries(
  zipFile: File,
  selectedFilenames: readonly string[],
): Promise<Blob> {
  if (selectedFilenames.length === 0) {
    throw new Error('Selecciona al menos un archivo para empaquetar.');
  }
  const items: { name: string; blob: Blob }[] = [];
  for (const name of selectedFilenames) {
    const blob = await extractZipEntryBlob(zipFile, name);
    items.push({ name, blob });
  }
  return createZipBlob(items);
}
