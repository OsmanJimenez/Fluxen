import { describe, expect, it } from 'vitest';
import { rollDice } from './dice-roller.logic';
describe('dice-roller logic', () => {
  it('produces CSPRNG dice values within [1, sides]', () => {
    const r = rollDice(10, 20);
    expect(r.rolls.length).toBe(10);
    expect(r.rolls.every((v) => v >= 1 && v <= 20)).toBe(true);
  });
});