import { describe, expect, it } from 'vitest';
import { toLowercaseText } from './lowercase.logic';
describe('lowercase logic', () => {
  it('transforms input accurately', () => {
    expect(toLowercaseText("Hello FLUXEN")).toBe("hello fluxen");
  });
});