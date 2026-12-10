import { describe, expect, it } from 'vitest';
import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { shiftAudioPitchSemitones } from './audio-pitch.logic';

describe('audio-pitch logic', () => {
  it('shifts pitch by semitones while preserving approximate duration', async () => {
    const wav = encodePcmToWavBlob([new Float32Array(16000).fill(0.3)], 8000); // 2.0s
    const res = await shiftAudioPitchSemitones(new File([wav], 'a.wav'), 4);
    expect(res.duration).toBeGreaterThan(1.7);
    expect(res.duration).toBeLessThan(2.3);
  });
});
