import { describe, expect, it } from 'vitest';
import { filterZipEntries, summarizeZipEntries } from './zip-browser.logic';

describe('zip-browser.logic', () => {
  it('summarizes file/folder counts, compression ratio, and filters by path query', () => {
    const entries = [
      { filename: 'docs/', directory: true, uncompressedSize: 0, compressedSize: 0, lastModDate: new Date() },
      { filename: 'docs/readme.md', directory: false, uncompressedSize: 1000, compressedSize: 400, lastModDate: new Date() },
      { filename: 'img/logo.png', directory: false, uncompressedSize: 1000, compressedSize: 600, lastModDate: new Date() },
    ];
    const sum = summarizeZipEntries(entries);
    expect(sum.fileCount).toBe(2);
    expect(sum.folderCount).toBe(1);
    expect(sum.compressionRatioPct).toBe(50);

    expect(filterZipEntries(entries, 'readme')).toHaveLength(1);
    expect(filterZipEntries(entries, '')).toHaveLength(3);
  });
});
