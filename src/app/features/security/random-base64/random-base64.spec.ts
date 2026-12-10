import { describe, expect, it } from 'vitest';
import { generateRandomKeyBatch } from './random-base64.logic';

describe('random-base64 logic', () => {
  it('generates consistent Base64, Base64URL, and Hex encodings of the exact same random bytes', () => {
    const batch = generateRandomKeyBatch(32, 3);
    expect(batch).toHaveLength(3);

    for (const entry of batch) {
      expect(entry.byteLength).toBe(32);
      expect(entry.bitLength).toBe(256);
      expect(entry.hex).toMatch(/^[0-9a-f]{64}$/);
      expect(entry.base64Url).not.toMatch(/[+/=]/);
      // Verify Base64 decodes back to the exact same 32 bytes as Hex
      const decoded = atob(entry.base64);
      expect(decoded.length).toBe(32);
      const reHex = Array.from(decoded, (c) => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
      expect(reHex).toBe(entry.hex);
    }
  });
});
