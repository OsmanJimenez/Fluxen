import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export function synthesizeBinauralBeatWav(
  baseHz: number,
  beatHz: number,
  durationSec: number,
  sampleRate = 44100,
): { blob: Blob; leftHz: number; rightHz: number } {
  const leftHz = Math.max(40, Math.min(1000, baseHz));
  const diff = Math.max(0.5, Math.min(40, beatHz));
  const rightHz = leftHz + diff;
  const dur = Math.max(1, Math.min(60, durationSec));
  const len = Math.floor(dur * sampleRate);
  const left = new Float32Array(len);
  const right = new Float32Array(len);
  const fade = Math.min(Math.floor(sampleRate * 0.05), Math.floor(len / 4));

  for (let i = 0; i < len; i++) {
    const t = i / sampleRate;
    let env = 0.35;
    if (i < fade) env *= i / fade;
    else if (i > len - fade) env *= (len - i) / fade;
    left[i] = Math.sin(2 * Math.PI * leftHz * t) * env;
    right[i] = Math.sin(2 * Math.PI * rightHz * t) * env;
  }

  return { blob: encodePcmToWavBlob([left, right], sampleRate), leftHz, rightHz };
}
