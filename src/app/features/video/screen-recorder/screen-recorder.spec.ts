import { describe, expect, it } from 'vitest';
import { pickSupportedVideoMime } from './screen-recorder.logic';

describe('screen-recorder logic', () => {
  it('returns a valid MIME string fallback when MediaRecorder is unavailable', () => {
    expect(pickSupportedVideoMime()).toContain('video/');
  });
});
