import { describe, expect, it } from 'vitest';
import { encodeUrlText } from './url-encoder.logic';
describe('url-encoder logic', () => {
  it('transforms input accurately', () => {
    expect(encodeUrlText("a b&c")).toBe("a%20b%26c");
  });
});