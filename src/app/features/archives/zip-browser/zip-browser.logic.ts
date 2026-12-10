import {
  ZipArchiveEntryMeta,
  listZipEntries,
} from '../../../infrastructure/archives/zip-reader';

export interface ZipArchiveSummary {
  readonly totalEntries: number;
  readonly fileCount: number;
  readonly folderCount: number;
  readonly totalUncompressed: number;
  readonly totalCompressed: number;
  readonly compressionRatioPct: number;
}

export function summarizeZipEntries(entries: readonly ZipArchiveEntryMeta[]): ZipArchiveSummary {
  let fileCount = 0;
  let folderCount = 0;
  let totalUncompressed = 0;
  let totalCompressed = 0;

  for (const e of entries) {
    if (e.directory) folderCount++;
    else fileCount++;
    totalUncompressed += e.uncompressedSize;
    totalCompressed += e.compressedSize;
  }

  const compressionRatioPct =
    totalUncompressed > 0
      ? Number((((totalUncompressed - totalCompressed) / totalUncompressed) * 100).toFixed(1))
      : 0;

  return {
    totalEntries: entries.length,
    fileCount,
    folderCount,
    totalUncompressed,
    totalCompressed,
    compressionRatioPct,
  };
}

export function filterZipEntries(
  entries: readonly ZipArchiveEntryMeta[],
  query: string,
): ZipArchiveEntryMeta[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...entries];
  return entries.filter((e) => e.filename.toLowerCase().includes(q));
}

export async function browseZipFile(file: File): Promise<ZipArchiveEntryMeta[]> {
  return listZipEntries(file);
}
