import { describe, expect, it } from 'vitest';
import { decodeWavBuffer, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { convertAudioChannels } from './stereo-to-mono.logic';

describe('stereo-to-mono logic', () => {
  it('mixes stereo to averaged mono and swaps L/R channels accurately', async () => {
    const l = new Float32Array([0.8, 0.8]);
    const r = new Float32Array([0.2, 0.2]);
    const file = new File([encodePcmToWavBlob([l, r], 8000)], 'st.wav');

    const mono = await convertAudioChannels(file, 'to-mono');
    expect(mono.outputChannels).toBe(1);
    const monoPcm = decodeWavBuffer(await mono.blob.arrayBuffer());
    expect(monoPcm.channels[0][0]).toBeCloseTo(0.5, 2);

    const swapped = await convertAudioChannels(file, 'swap-lr');
    const swappedPcm = decodeWavBuffer(await swapped.blob.arrayBuffer());
    expect(swappedPcm.channels[0][0]).toBeCloseTo(0.2, 2);
    expect(swappedPcm.channels[1][0]).toBeCloseTo(0.8, 2);
  });
});
