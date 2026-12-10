import { describe, expect, it } from 'vitest';
import { applyRot13 } from './rot13.logic';
describe('rot13 logic', () => {
  it('transforms input accurately', () => {
    expect(applyRot13("Hello")).toBe("Uryyb");
  });
});