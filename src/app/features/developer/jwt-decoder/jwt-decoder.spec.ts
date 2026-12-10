import { describe, expect, it } from 'vitest';
import { inspectJwtToken } from './jwt-decoder.logic';
describe('jwt-decoder logic', () => {
  it('decodes JWT header and payload JSON', () => {
    const r = inspectJwtToken('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MiJ9.sig');
    expect(r.data?.header['alg']).toBe('HS256');
    expect(r.data?.payload['sub']).toBe('42');
  });
});