import { createZipBlob } from '../../../infrastructure/archives/zip-builder';

export function normalizeZipFileName(name: string): string {
  const clean = name.trim().replace(/[<>:"/\\|?*]+/g, '') || 'archive';
  return clean.toLowerCase().endsWith('.zip') ? clean : `${clean}.zip`;
}

export function buildArchiveEntries(
  files: readonly File[],
  folderPrefix: string,
): Array<{ name: string; blob: Blob }> {
  const prefix = folderPrefix.trim().replace(/^\/+|\/+$/g, '');
  return files.map((f) => ({
    name: prefix ? `${prefix}/${f.name}` : f.name,
    blob: f,
  }));
}

export async function createArchiveFromFiles(
  files: readonly File[],
  folderPrefix: string,
): Promise<{ blob: Blob; originalBytes: number; zipBytes: number }> {
  if (files.length === 0) {
    throw new Error('Selecciona al menos un archivo para crear el ZIP.');
  }
  const originalBytes = files.reduce((sum, f) => sum + f.size, 0);
  const blob = await createZipBlob(buildArchiveEntries(files, folderPrefix));
  return { blob, originalBytes, zipBytes: blob.size };
}
