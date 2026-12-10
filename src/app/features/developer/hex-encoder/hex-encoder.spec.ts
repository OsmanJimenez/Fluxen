import { describe, expect, it } from 'vitest';
import { encodeHexUtf8 } from './hex-encoder.logic';
describe('hex-encoder logic', () => {
  it('transforms input accurately', () => {
    expect(encodeHexUtf8("Fluxen")).toBe("46 6c 75 78 65 6e");
  });
});