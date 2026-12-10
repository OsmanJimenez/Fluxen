import { describe, expect, it } from 'vitest';
import { formatStopwatchMs } from './stopwatch.logic';
describe('stopwatch logic', () => {
  it('formats milliseconds with centiseconds precision', () => {
    expect(formatStopwatchMs(65430)).toBe('01:05.43');
  });
});