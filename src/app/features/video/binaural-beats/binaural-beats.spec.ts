import { describe, expect, it } from 'vitest';
import { decodeWavBuffer } from '../../../infrastructure/media/pcm-wav';
import { synthesizeBinauralBeatWav } from './binaural-beats.logic';

describe('binaural-beats logic', () => {
  it('synthesizes true 2-channel stereo WAV with distinct left/right frequencies', async () => {
    const res = synthesizeBinauralBeatWav(200, 10, 1, 8000);
    expect(res.leftHz).toBe(200);
    expect(res.rightHz).toBe(210);
    const pcm = decodeWavBuffer(await res.blob.arrayBuffer());
    expect(pcm.channels).toHaveLength(2);
    expect(pcm.channels[0][100]).not.toBeCloseTo(pcm.channels[1][100], 2);
  });
});
