import { describe, expect, it } from 'vitest';
import { computePeakAndRms, decodeWavBuffer, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { normalizeAudioPeak } from './normalize-audio.logic';

describe('normalize-audio logic', () => {
  it('raises peak amplitude to exact target dBFS', async () => {
    const ch = new Float32Array(1000).fill(0.1);
    const wav = encodePcmToWavBlob([ch], 8000);
    const { blob } = await normalizeAudioPeak(new File([wav], 'low.wav'), -1);
    const out = decodeWavBuffer(await blob.arrayBuffer());
    expect(computePeakAndRms(out.channels).peakDb).toBeCloseTo(-1, 0);
  });
});
