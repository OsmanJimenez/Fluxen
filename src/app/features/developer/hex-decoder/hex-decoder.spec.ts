import { describe, expect, it } from 'vitest';
import { decodeHexUtf8 } from './hex-decoder.logic';
describe('hex-decoder logic', () => {
  it('transforms input accurately', () => {
    expect(decodeHexUtf8("46 6c 75 78 65 6e")).toBe("Fluxen");
  });
});