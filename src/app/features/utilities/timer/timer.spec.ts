import { describe, expect, it } from 'vitest';
import { formatTimerSeconds } from './timer.logic';
describe('timer logic', () => {
  it('formats remaining seconds as MM:SS', () => {
    expect(formatTimerSeconds(125)).toBe('02:05');
    expect(formatTimerSeconds(-3)).toBe('00:00');
  });
});