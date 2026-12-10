import { describe, expect, it } from 'vitest';
import { pickRandomWinners } from './random-picker.logic';
describe('random-picker logic', () => {
  it('picks distinct winners using Fisher-Yates CSPRNG', () => {
    const r = pickRandomWinners('A\nB\nC\nD', 2);
    expect(r.winners.length).toBe(2);
    expect(new Set(r.winners).size).toBe(2);
  });
});