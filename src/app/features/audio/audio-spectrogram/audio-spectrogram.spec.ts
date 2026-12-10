import { describe, expect, it } from 'vitest';
import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { analyzeAudioSpectrum } from './audio-spectrogram.logic';

describe('audio-spectrogram logic', () => {
  it('detects the dominant frequency of a pure 440 Hz sine wave', async () => {
    const sr = 8000;
    const samples = new Float32Array(1024);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.sin((2 * Math.PI * 440 * i) / sr);
    const wav = encodePcmToWavBlob([samples], sr);
    const res = await analyzeAudioSpectrum(new File([wav], 'a440.wav'));
    expect(Math.abs(res.dominantFrequencyHz - 440)).toBeLessThanOrEqual(20);
  });
});
