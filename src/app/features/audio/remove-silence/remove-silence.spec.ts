import { describe, expect, it } from 'vitest';
import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { stripAudioSilence } from './remove-silence.logic';

describe('remove-silence logic', () => {
  it('removes silent segments while retaining active audio windows', async () => {
    const ch = new Float32Array(8000); // 1.0s at 8kHz: first 0.5s silent, last 0.5s tone
    for (let i = 4000; i < 8000; i++) ch[i] = 0.5;
    const wav = encodePcmToWavBlob([ch], 8000);

    const res = await stripAudioSilence(new File([wav], 'pause.wav'), -40);
    expect(res.outputDuration).toBeCloseTo(0.5, 1);
  });
});
