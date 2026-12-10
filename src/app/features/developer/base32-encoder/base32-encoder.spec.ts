import { describe, expect, it } from 'vitest';
import { encodeBase32Text, decodeBase32Text } from './base32-encoder.logic';
describe('base32-encoder logic', () => {
  it('round-trips encode and decode accurately', () => {
    const enc = encodeBase32Text("foobar");
    expect(enc).toBe("MZXW6YTBOI======");
    expect(decodeBase32Text(enc)).toBe("foobar");
  });
});