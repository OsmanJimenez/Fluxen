import { describe, expect, it } from 'vitest';
import { pickWebcamVideoMime } from './webcam-recorder.logic';

describe('webcam-recorder logic', () => {
  it('returns a valid video MIME string', () => {
    expect(pickWebcamVideoMime()).toContain('video/');
  });
});
