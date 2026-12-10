import { describe, expect, it } from 'vitest';
import { inspectJwtToken } from './jwt-inspect.logic';

function toBase64Url(obj: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

describe('jwt-inspect logic', () => {
  it('decodes UTF-8 claims, strips Bearer prefix, and flags expired tokens', () => {
    const token = `Bearer ${toBase64Url({ alg: 'EdDSA', typ: 'JWT' })}.${toBase64Url({
      sub: 'u-42',
      name: 'Ósman Jiménez',
      iat: 1700000000,
      exp: 1700003600,
    })}.sig123`;

    const res = inspectJwtToken(token, 1700004000);
    expect(res.algorithm).toBe('EdDSA');
    expect(res.payload['name']).toBe('Ósman Jiménez');
    expect(res.timeStatus).toBe('expired');
    expect(res.dates).toHaveLength(2);
    expect(res.signatureSegment).toBe('sig123');
  });

  it('flags active token as valid when now < exp', () => {
    const token = `${toBase64Url({ alg: 'HS256' })}.${toBase64Url({ exp: 2000000000 })}.sig`;
    const res = inspectJwtToken(token, 1700000000);
    expect(res.timeStatus).toBe('valid');
  });

  it('rejects malformed tokens with fewer than 3 segments', () => {
    expect(() => inspectJwtToken('abc.def')).toThrow(/3 segmentos/);
  });
});
