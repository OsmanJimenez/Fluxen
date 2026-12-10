import { describe, expect, it } from 'vitest';
import { createAsymmetricKeyPair } from './key-pair-generator.logic';
describe('key-pair-generator logic', () => {
  it('generates ECDSA PEM and JWK pair locally', async () => {
    const k = await createAsymmetricKeyPair('P-256');
    expect(k.publicPem).toContain('BEGIN PUBLIC KEY');
    expect(JSON.parse(k.publicJwk).kty).toBe('EC');
  });
});