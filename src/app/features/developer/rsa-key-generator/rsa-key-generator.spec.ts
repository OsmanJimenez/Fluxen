import { describe, expect, it } from 'vitest';
import { createRsaKeys } from './rsa-key-generator.logic';
describe('rsa-key-generator logic', () => {
  it('generates real 2048-bit RSA SPKI/PKCS8 PEM keys', async () => {
    const k = await createRsaKeys(2048);
    expect(k.publicPem).toContain('BEGIN PUBLIC KEY');
    expect(k.privatePem).toContain('BEGIN PRIVATE KEY');
  });
});