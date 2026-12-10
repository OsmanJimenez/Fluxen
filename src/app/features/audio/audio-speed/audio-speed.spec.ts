import { describe, expect, it } from 'vitest';
import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { changeAudioSpeed } from './audio-speed.logic';

describe('audio-speed logic', () => {
  it('halves duration when doubling playback speed to 2x', async () => {
    const wav = encodePcmToWavBlob([new Float32Array(8000).fill(0.4)], 8000);
    const res = await changeAudioSpeed(new File([wav], 'a.wav'), 2);
    expect(res.duration).toBeCloseTo(0.5, 2);
  });
});
