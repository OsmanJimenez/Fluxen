import { describe, expect, it } from 'vitest';
import { createAsymmetricKeyPair } from './ssh-key-generator.logic';
describe('ssh-key-generator logic', () => {
  it('generates ECDSA PEM and JWK pair locally', async () => {
    const k = await createAsymmetricKeyPair('P-256');
    expect(k.publicPem).toContain('BEGIN PUBLIC KEY');
    expect(JSON.parse(k.publicJwk).kty).toBe('EC');
  });
});