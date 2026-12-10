import { describe, expect, it } from 'vitest';
import { decodeWavBuffer } from '../../../infrastructure/media/pcm-wav';
import { synthesizeDtmfSequenceWav } from './dtmf-generator.logic';

describe('dtmf-generator logic', () => {
  it('synthesizes dual-tone ITU-T Q.23 WAV for valid keypad digits', async () => {
    const res = synthesizeDtmfSequenceWav('123#', 100, 50, 8000);
    expect(res.toneCount).toBe(4);
    const pcm = decodeWavBuffer(await res.blob.arrayBuffer());
    expect(pcm.duration).toBeCloseTo(0.6, 2);
  });
});
