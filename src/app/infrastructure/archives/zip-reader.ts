import { BlobReader, BlobWriter, ZipReader } from '@zip.js/zip.js';

export interface ZipArchiveEntryMeta {
  readonly filename: string;
  readonly directory: boolean;
  readonly uncompressedSize: number;
  readonly compressedSize: number;
  readonly lastModDate: Date;
}

export async function listZipEntries(file: Blob): Promise<ZipArchiveEntryMeta[]> {
  const reader = new ZipReader(new BlobReader(file));
  try {
    const entries = await reader.getEntries();
    return entries.map((e) => ({
      filename: e.filename,
      directory: e.directory,
      uncompressedSize: e.uncompressedSize,
      compressedSize: e.compressedSize,
      lastModDate: e.lastModDate,
    }));
  } finally {
    await reader.close();
  }
}

export async function extractZipEntryBlob(file: Blob, targetFilename: string): Promise<Blob> {
  const reader = new ZipReader(new BlobReader(file));
  try {
    const entries = await reader.getEntries();
    const match = entries.find((e) => e.filename === targetFilename && !e.directory);
    if (!match || !('getData' in match) || typeof match.getData !== 'function') {
      throw new Error(`No se encontró el archivo "${targetFilename}" dentro del ZIP.`);
    }
    return await match.getData(new BlobWriter());
  } finally {
    await reader.close();
  }
}
