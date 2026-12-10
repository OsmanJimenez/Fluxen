import {
  ZipArchiveEntryMeta,
  extractZipEntryBlob,
  listZipEntries,
} from '../../../infrastructure/archives/zip-reader';

export function extractBaseName(path: string): string {
  const parts = path.split('/').filter(Boolean);
  return parts[parts.length - 1] || 'file';
}

export async function inspectZipForExtraction(file: File): Promise<ZipArchiveEntryMeta[]> {
  const all = await listZipEntries(file);
  return all.filter((e) => !e.directory);
}

export async function extractSingleFileFromZip(
  zipFile: File,
  entryPath: string,
): Promise<{ blob: Blob; downloadName: string }> {
  const blob = await extractZipEntryBlob(zipFile, entryPath);
  return { blob, downloadName: extractBaseName(entryPath) };
}
