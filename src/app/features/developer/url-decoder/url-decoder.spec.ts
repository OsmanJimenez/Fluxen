import { describe, expect, it } from 'vitest';
import { decodeUrlText } from './url-decoder.logic';
describe('url-decoder logic', () => {
  it('transforms input accurately', () => {
    expect(decodeUrlText("hola%20mundo%21")).toBe("hola mundo!");
  });
});