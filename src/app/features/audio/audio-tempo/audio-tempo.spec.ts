import { describe, expect, it } from 'vitest';
import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { changeAudioTempoKeepPitch } from './audio-tempo.logic';

describe('audio-tempo logic', () => {
  it('stretches or compresses duration via Overlap-Add', async () => {
    const wav = encodePcmToWavBlob([new Float32Array(16000).fill(0.3)], 8000); // 2.0s
    const res = await changeAudioTempoKeepPitch(new File([wav], 'a.wav'), 2);
    expect(res.duration).toBeCloseTo(1.0, 1);
  });
});
