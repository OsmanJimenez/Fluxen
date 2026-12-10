import { encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export const DTMF_FREQS: Record<string, readonly [number, number]> = {
  '1': [697, 1209], '2': [697, 1336], '3': [697, 1477], A: [697, 1633],
  '4': [770, 1209], '5': [770, 1336], '6': [770, 1477], B: [770, 1633],
  '7': [852, 1209], '8': [852, 1336], '9': [852, 1477], C: [852, 1633],
  '*': [941, 1209], '0': [941, 1336], '#': [941, 1477], D: [941, 1633],
};

export function synthesizeDtmfSequenceWav(
  sequence: string,
  toneMs = 120,
  gapMs = 60,
  sampleRate = 16000,
): { blob: Blob; toneCount: number } {
  const keys = sequence.toUpperCase().split('').filter((ch) => ch in DTMF_FREQS);
  if (keys.length === 0) throw new Error('Ingresa al menos un dígito DTMF válido (0–9, *, #, A–D).');

  const toneSamples = Math.max(160, Math.round((toneMs / 1000) * sampleRate));
  const gapSamples = Math.max(80, Math.round((gapMs / 1000) * sampleRate));
  const total = keys.length * (toneSamples + gapSamples);
  const out = new Float32Array(total);

  keys.forEach((key, idx) => {
    const [f1, f2] = DTMF_FREQS[key];
    const start = idx * (toneSamples + gapSamples);
    for (let i = 0; i < toneSamples; i++) {
      const t = i / sampleRate;
      out[start + i] = (Math.sin(2 * Math.PI * f1 * t) + Math.sin(2 * Math.PI * f2 * t)) * 0.3;
    }
  });

  return { blob: encodePcmToWavBlob([out], sampleRate), toneCount: keys.length };
}
