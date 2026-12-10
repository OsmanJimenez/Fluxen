import { describe, expect, it } from 'vitest';
import { generateRandomNumbers } from './random-number.logic';
describe('random-number logic', () => {
  it('generates unique sorted numbers in range', () => {
    const nums = generateRandomNumbers(1, 10, 5, true, true);
    expect(new Set(nums).size).toBe(5);
    expect(nums).toEqual([...nums].sort((a, b) => a - b));
  });
});