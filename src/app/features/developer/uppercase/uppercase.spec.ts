import { describe, expect, it } from 'vitest';
import { toUppercaseText } from './uppercase.logic';
describe('uppercase logic', () => {
  it('transforms input accurately', () => {
    expect(toUppercaseText("Hello Fluxen")).toBe("HELLO FLUXEN");
  });
});