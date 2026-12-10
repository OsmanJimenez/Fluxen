import { describe, expect, it } from 'vitest';
import { createZipBlob } from '../../../infrastructure/archives/zip-builder';
import {
  extractEntryFromArchive,
  filterZipEntries,
  loadZipArchiveEntries,
  repackSelectedEntries,
  summarizeZipEntries,
} from './zip-tool.logic';

describe('zip-tool logic', () => {
  it('loads entries, filters by query, extracts single file, and repacks selected subset', async () => {
    const zipBlob = await createZipBlob([
      { name: 'docs/readme.txt', blob: new Blob(['Hello Fluxen'], { type: 'text/plain' }) },
      { name: 'src/index.ts', blob: new Blob(['export const ok = true;'], { type: 'text/plain' }) },
    ]);
    const zipFile = new File([zipBlob], 'bundle.zip', { type: 'application/zip' });

    const entries = await loadZipArchiveEntries(zipFile);
    expect(entries).toHaveLength(2);

    const summary = summarizeZipEntries(entries);
    expect(summary.totalFiles).toBe(2);
    expect(summary.totalUncompressedBytes).toBeGreaterThan(20);

    const filtered = filterZipEntries(entries, 'readme');
    expect(filtered.map((e) => e.filename)).toEqual(['docs/readme.txt']);

    const extracted = await extractEntryFromArchive(zipFile, 'docs/readme.txt');
    expect(extracted.downloadName).toBe('readme.txt');
    expect(await extracted.blob.text()).toBe('Hello Fluxen');

    const subsetBlob = await repackSelectedEntries(zipFile, ['src/index.ts']);
    const subsetEntries = await loadZipArchiveEntries(
      new File([subsetBlob], 'subset.zip', { type: 'application/zip' }),
    );
    expect(subsetEntries.map((e) => e.filename)).toEqual(['src/index.ts']);
  });
});
