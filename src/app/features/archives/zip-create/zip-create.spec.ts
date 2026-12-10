import { describe, expect, it } from 'vitest';
import {
  buildArchiveEntries,
  normalizeZipFileName,
} from './zip-create.logic';

describe('zip-create.logic', () => {
  it('normalizes archive names to .zip and prepends sanitized internal folder prefix', () => {
    expect(normalizeZipFileName('backup')).toBe('backup.zip');
    expect(normalizeZipFileName('release.ZIP')).toBe('release.ZIP');

    const files = [new File(['hello'], 'notes.txt', { type: 'text/plain' })];
    expect(buildArchiveEntries(files, '/docs/')[0].name).toBe('docs/notes.txt');
    expect(buildArchiveEntries(files, '')[0].name).toBe('notes.txt');
  });
});
