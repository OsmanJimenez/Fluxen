import { describe, expect, it } from 'vitest';
import { encryptFilePayload } from './encrypt-file.logic';
import { decryptBinaryFile } from '../../../infrastructure/utilities/file-crypto';
describe('encrypt-file logic', () => {
  it('encrypts binary bytes with AES-256-GCM and restores exact content', async () => {
    const orig = new Uint8Array([1, 2, 3, 4, 5, 99]);
    const enc = await encryptFilePayload(orig, 'secret-pass', 'demo.bin', 'application/octet-stream');
    const dec = await decryptBinaryFile(enc, 'secret-pass');
    expect(Array.from(dec.bytes)).toEqual([1, 2, 3, 4, 5, 99]);
    expect(dec.meta.name).toBe('demo.bin');
  });
});