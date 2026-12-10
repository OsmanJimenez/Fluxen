import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export function synthesizeFrequencySweepWav(
  startHz: number,
  endHz: number,
  durationSec: number,
  sampleRate = 44100,
): { blob: Blob; sampleCount: number } {
  const f0 = Math.max(20, Math.min(20000, startHz));
  const f1 = Math.max(20, Math.min(20000, endHz));
  const dur = Math.max(0.5, Math.min(30, durationSec));
  const len = Math.floor(dur * sampleRate);
  const out = new Float32Array(len);

  let phase = 0;
  for (let i = 0; i < len; i++) {
    const progress = i / Math.max(1, len - 1);
    const instFreq = f0 * Math.pow(f1 / f0, progress); // logarithmic sweep
    phase += (2 * Math.PI * instFreq) / sampleRate;
    out[i] = Math.sin(phase) * 0.35;
  }

  return { blob: encodePcmToWavBlob([out], sampleRate), sampleCount: len };
}
