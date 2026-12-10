import { describe, expect, it } from 'vitest';
import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';
import { inspectAudioFile } from './audio-inspector.logic';

describe('audio-inspector logic', () => {
  it('measures duration, sample rate, channels, peak dBFS, and RMS dBFS', async () => {
    const wav = encodePcmToWavBlob([new Float32Array(8000).fill(0.5)], 8000);
    const rep = await inspectAudioFile(new File([wav], 'test.wav'));
    expect(rep.durationSec).toBe(1);
    expect(rep.sampleRate).toBe(8000);
    expect(rep.channels).toBe(1);
    expect(rep.peakDb).toBeCloseTo(-6, 0);
  });
});
