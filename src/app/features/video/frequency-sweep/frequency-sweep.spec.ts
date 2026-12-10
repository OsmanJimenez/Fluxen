import { describe, expect, it } from 'vitest';
import { decodeWavBuffer } from '../../../infrastructure/media/pcm-wav';
import { synthesizeFrequencySweepWav } from './frequency-sweep.logic';

describe('frequency-sweep logic', () => {
  it('generates a logarithmic sine sweep WAV of exact duration', async () => {
    const res = synthesizeFrequencySweepWav(200, 2000, 2, 8000);
    expect(res.sampleCount).toBe(16000);
    const pcm = decodeWavBuffer(await res.blob.arrayBuffer());
    expect(pcm.duration).toBeCloseTo(2, 2);
  });
});
