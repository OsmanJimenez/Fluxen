import { describe, expect, it } from 'vitest';
import { removeAudioFromVideo } from './mute-video.logic';

describe('mute-video logic', () => {
  it('exports Mediabunny audio-discard video processor', () => {
    expect(typeof removeAudioFromVideo).toBe('function');
  });
});
