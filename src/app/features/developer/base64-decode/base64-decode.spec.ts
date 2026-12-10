import { describe, expect, it } from 'vitest';
import { decodeBase64Strict } from './base64-decode.logic';
describe('base64-decode logic', () => {
  it('transforms input accurately', () => {
    expect(decodeBase64Strict("Rmx1eGVu")).toBe("Fluxen");
  });
});