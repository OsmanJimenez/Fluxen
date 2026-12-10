import { describe, expect, it } from 'vitest';
import { inspectFileHeader } from './file-inspect.logic';
describe('file-inspect logic', () => {
  it('detects PNG magic bytes and flags MIME mismatch', () => {
    const r = inspectFileHeader(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a]), 'image/jpeg');
    expect(r.detectedMime).toBe('image/png');
    expect(r.mismatch).toBe(true);
  });
});