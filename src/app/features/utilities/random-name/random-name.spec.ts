import { describe, expect, it } from 'vitest';
import { generateRandomNames } from './random-name.logic';
describe('random-name logic', () => {
  it('generates requested count of names and ASCII usernames', () => {
    const out = generateRandomNames(5);
    expect(out.length).toBe(5);
    expect(out[0].username).toMatch(/^[a-z]+\.[a-z]+\d{2}$/);
  });
});