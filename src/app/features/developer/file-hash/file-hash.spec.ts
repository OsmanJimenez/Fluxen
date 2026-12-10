import { describe, expect, it } from 'vitest';
import { computeAllFileHashes } from './file-hash.logic';
describe('file-hash logic', () => {
  it('computes SHA-1/256/384/512 simultaneously via Web Crypto', async () => {
    const h = await computeAllFileHashes(new TextEncoder().encode('abc'));
    expect(h.sha256).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    expect(h.sha512.length).toBe(128);
  });
});