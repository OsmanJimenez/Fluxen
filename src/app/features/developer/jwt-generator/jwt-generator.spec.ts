import { describe, expect, it } from 'vitest';
import { createSignedJwt } from './jwt-generator.logic';
describe('jwt-generator logic', () => {
  it('signs a 3-part HS256 JWT with Web Crypto HMAC', async () => {
    const jwt = await createSignedJwt('{"sub":"1"}', 'secret');
    expect(jwt.split('.').length).toBe(3);
  });
});