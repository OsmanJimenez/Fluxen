import { describe, expect, it } from 'vitest';
import { frequencyToNoteName } from './tone-generator.logic';
describe('tone-generator logic', () => {
  it('maps 440 Hz to A4 and 261.63 Hz to C4', () => {
    expect(frequencyToNoteName(440)).toBe('A4');
    expect(frequencyToNoteName(261.63)).toBe('C4');
  });
});