import { describe, expect, it } from 'vitest';
import { decodeWavBuffer, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { trimAudioClip } from './audio-trimmer.logic';

describe('audio-trimmer logic', () => {
  it('slices exact [start, end] duration from PCM buffer', async () => {
    const wav = encodePcmToWavBlob([new Float32Array(8000).fill(0.5)], 8000); // 1.0s
    const { blob, duration } = await trimAudioClip(new File([wav], '1s.wav'), 0.25, 0.75);
    expect(duration).toBeCloseTo(0.5, 2);
    const out = decodeWavBuffer(await blob.arrayBuffer());
    expect(out.channels[0].length).toBe(4000);
  });
});
