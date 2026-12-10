import { describe, expect, it } from 'vitest';
import { formatHexBytes, generateRandomHexBatch } from './random-hex.logic';

describe('random-hex logic', () => {
  it('formats bytes in plain, 0x-prefixed, and colon-separated styles', () => {
    const sample = new Uint8Array([0x0a, 0xff, 0x10]);
    expect(formatHexBytes(sample, false, 'plain')).toBe('0aff10');
    expect(formatHexBytes(sample, true, 'prefixed')).toBe('0x0AFF10');
    expect(formatHexBytes(sample, true, 'colon')).toBe('0A:FF:10');
  });

  it('generates batches with exact byte and bit lengths', () => {
    const res = generateRandomHexBatch({
      byteLength: 16,
      count: 5,
      uppercase: false,
      style: 'plain',
    });

    expect(res.bitLength).toBe(128);
    expect(res.hexCharCount).toBe(32);
    expect(res.values).toHaveLength(5);
    for (const v of res.values) {
      expect(v).toMatch(/^[0-9a-f]{32}$/);
    }
  });
});
