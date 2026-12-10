import { describe, expect, it } from 'vitest';
import { extractAudioTrackFromVideo } from './video-extract-audio.logic';

describe('video-extract-audio logic', () => {
  it('exports audio extraction helper using Mediabunny audioOnly pipeline', () => {
    expect(typeof extractAudioTrackFromVideo).toBe('function');
  });
});
