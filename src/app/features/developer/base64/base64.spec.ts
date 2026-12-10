import { describe, expect, it } from 'vitest';
import { encodeBase64, decodeBase64 } from './base64.logic';
describe('base64 logic', () => {
  it('round-trips encode and decode accurately', () => {
    const enc = encodeBase64("Fluxen");
    expect(enc).toBe("Rmx1eGVu");
    expect(decodeBase64(enc)).toBe("Fluxen");
  });
});