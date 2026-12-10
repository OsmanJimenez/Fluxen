import { describe, expect, it } from 'vitest';
import { decodeWavBuffer, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { applyAudioFade } from './audio-fade.logic';

describe('audio-fade logic', () => {
  it('attenuates start and end samples to zero while keeping middle amplitude intact', async () => {
    const ch = new Float32Array(8000).fill(0.8);
    const wav = encodePcmToWavBlob([ch], 8000);
    const { blob } = await applyAudioFade(new File([wav], 'tone.wav'), 0.2, 0.2);
    const out = decodeWavBuffer(await blob.arrayBuffer());
    expect(Math.abs(out.channels[0][0])).toBeLessThan(0.01);
    expect(Math.abs(out.channels[0][4000])).toBeGreaterThan(0.75);
    expect(Math.abs(out.channels[0][7999])).toBeLessThan(0.01);
  });
});
