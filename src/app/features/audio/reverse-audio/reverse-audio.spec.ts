import { describe, expect, it } from 'vitest';
import { decodeWavBuffer, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { reverseAudioClip } from './reverse-audio.logic';

describe('reverse-audio logic', () => {
  it('reverses exact sample order from start to end', async () => {
    const ch = new Float32Array([0.1, 0.3, 0.6, 0.9]);
    const wav = encodePcmToWavBlob([ch], 8000);
    const { blob } = await reverseAudioClip(new File([wav], 'ramp.wav'));
    const out = decodeWavBuffer(await blob.arrayBuffer());
    expect(out.channels[0][0]).toBeCloseTo(0.9, 2);
    expect(out.channels[0][3]).toBeCloseTo(0.1, 2);
  });
});
