import { describe, expect, it } from 'vitest';
import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { joinAudioClips } from './audio-joiner.logic';

describe('audio-joiner logic', () => {
  it('concatenates two WAV clips with exact silence gap duration', async () => {
    const a = new File([encodePcmToWavBlob([new Float32Array(4000).fill(0.5)], 8000)], 'a.wav'); // 0.5s
    const b = new File([encodePcmToWavBlob([new Float32Array(4000).fill(0.5)], 8000)], 'b.wav'); // 0.5s
    const res = await joinAudioClips([a, b], 500);
    expect(res.totalDuration).toBeCloseTo(1.5, 2);
  });
});
