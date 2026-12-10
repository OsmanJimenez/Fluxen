import { describe, expect, it } from 'vitest';
import { computeTotp } from './totp-generator.logic';
describe('totp-generator logic', () => {
  it('computes RFC 6238 6-digit TOTP code', async () => {
    const r = await computeTotp('GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', 59_000);
    expect(r.code).toBe('287082');
  });
});