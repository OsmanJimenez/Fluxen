import { describe, expect, it } from 'vitest';
import { getPomodoroDuration, formatPomodoro } from './pomodoro-timer.logic';
describe('pomodoro-timer logic', () => {
  it('returns standard 25/5/15 minute durations', () => {
    expect(getPomodoroDuration('focus')).toBe(1500);
    expect(getPomodoroDuration('shortBreak')).toBe(300);
    expect(formatPomodoro(900)).toBe('15:00');
  });
});