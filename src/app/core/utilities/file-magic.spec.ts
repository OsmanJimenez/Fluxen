import { describe, expect, it } from 'vitest';
import {
  formatBytes,
  inspectFileMagic,
  isSafeArchivePath,
  replaceFileExtension,
  sanitizeFileName,
} from './file-magic';

describe('file-magic utilities', () => {
  it('detects PNG signature accurately', async () => {
    const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00]);
    const file = new File([pngBytes], 'sample.png', { type: 'image/png' });
    const info = await inspectFileMagic(file);
    expect(info.detectedFormatId).toBe('png');
    expect(info.extensionMismatch).toBe(false);
    expect(info.headerHex.startsWith('89 50 4E 47')).toBe(true);
  });

  it('flags extension mismatch when a PNG is renamed to .jpg', async () => {
    const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const file = new File([pngBytes], 'fake.jpg', { type: 'image/jpeg' });
    const info = await inspectFileMagic(file);
    expect(info.detectedFormatId).toBe('png');
    expect(info.extensionMismatch).toBe(true);
  });

  it('detects PDF signature accurately', async () => {
    const file = new File(['%PDF-1.7\n1 0 obj\n'], 'doc.pdf', { type: 'application/pdf' });
    const info = await inspectFileMagic(file);
    expect(info.detectedFormatId).toBe('pdf');
    expect(info.extensionMismatch).toBe(false);
  });

  it('blocks Zip-Slip traversal paths', () => {
    expect(isSafeArchivePath('folder/file.txt')).toBe(true);
    expect(isSafeArchivePath('../evil.txt')).toBe(false);
    expect(isSafeArchivePath('a/../../etc/passwd')).toBe(false);
    expect(isSafeArchivePath('/absolute/path.txt')).toBe(false);
    expect(isSafeArchivePath('C:\\Windows\\system32\\cmd.exe')).toBe(false);
  });

  it('sanitizes filenames and replaces extensions cleanly', () => {
    expect(sanitizeFileName('bad<>:"/\\|?*name.pdf')).toBe('bad_________name.pdf');
    expect(replaceFileExtension('photo.PNG', 'webp')).toBe('photo.webp');
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(1536)).toBe('1.50 KB');
  });
});

