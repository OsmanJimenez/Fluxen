import { describe, expect, it } from 'vitest';
import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { buildWaveformSvgFromAudio } from './audio-waveform.logic';

describe('audio-waveform logic', () => {
  it('generates SVG waveform with exact bar count from audio peaks', async () => {
    const wav = encodePcmToWavBlob([new Float32Array(4000).fill(0.6)], 8000);
    const svg = await buildWaveformSvgFromAudio(new File([wav], 'a.wav'), 40);
    expect((svg.match(/<rect /g) ?? []).length).toBe(40);
  });
});
