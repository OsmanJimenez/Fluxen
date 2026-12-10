import { describe, expect, it } from 'vitest';
import { convertNumberBases } from './number-base-converter.logic';
describe('number-base-converter logic', () => {
  it('converts arbitrary precision bases 2..36 via BigInt', () => {
    const r = convertNumberBases('255', 10, 16);
    expect(r.hex).toBe('FF');
    expect(r.bin).toBe('11111111');
  });
});