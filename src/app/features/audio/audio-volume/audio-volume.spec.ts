import { describe, expect, it } from 'vitest';
import { computePeakAndRms, decodeWavBuffer, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { adjustAudioVolume } from './audio-volume.logic';

describe('audio-volume logic', () => {
  it('scales PCM amplitude by exact dB gain factor', async () => {
    const ch = new Float32Array(1000).fill(0.25);
    const wav = encodePcmToWavBlob([ch], 8000);
    const { blob } = await adjustAudioVolume(new File([wav], 'quiet.wav'), 6);
    const out = decodeWavBuffer(await blob.arrayBuffer());
    expect(computePeakAndRms(out.channels).peak).toBeCloseTo(0.5, 1);
  });
});
