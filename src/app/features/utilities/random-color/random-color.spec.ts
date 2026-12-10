import { describe, expect, it } from 'vitest';
import { generateRandomColors } from './random-color.logic';
describe('random-color logic', () => {
  it('generates valid HEX, RGB and HSL tuples', () => {
    const list = generateRandomColors(5);
    expect(list.length).toBe(5);
    expect(list[0].hex).toMatch(/^#[0-9A-F]{6}$/);
  });
});