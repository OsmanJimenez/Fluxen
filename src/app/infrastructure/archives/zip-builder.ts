import { BlobReader, BlobWriter, ZipWriter } from '@zip.js/zip.js';

export interface ZipFileEntry {
  readonly name: string;
  readonly blob: Blob;
}

export async function createZipBlob(entries: readonly ZipFileEntry[]): Promise<Blob> {
  if (entries.length === 0) {
    throw new Error('Se requiere al menos un archivo para generar el ZIP.');
  }
  const writer = new ZipWriter(new BlobWriter('application/zip'));
  try {
    for (const entry of entries) {
      await writer.add(entry.name, new BlobReader(entry.blob));
    }
    return await writer.close();
  } catch (err) {
    await writer.close().catch(() => undefined);
    throw err;
  }
}
