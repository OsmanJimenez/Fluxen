import { describe, expect, it } from 'vitest';
import { computeDigestHex } from './hash-sha256.logic';
describe('hash-sha256 logic', () => {
  it('matches NIST SHA-256 vector for "abc"', async () => {
    const hex = await computeDigestHex(new TextEncoder().encode('abc'), 'SHA-256');
    expect(hex).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });
});