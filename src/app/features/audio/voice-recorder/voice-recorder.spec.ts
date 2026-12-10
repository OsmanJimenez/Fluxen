import { describe, expect, it } from 'vitest';
import { formatRecordingTimer } from './voice-recorder.logic';

describe('voice-recorder logic', () => {
  it('formats elapsed recording seconds as MM:SS', () => {
    expect(formatRecordingTimer(0)).toBe('00:00');
    expect(formatRecordingTimer(125)).toBe('02:05');
  });
});
