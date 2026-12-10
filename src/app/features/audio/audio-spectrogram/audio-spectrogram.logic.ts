import { decodeAudioFileToPcm } from '../../../infrastructure/media/pcm-wav';

export interface SpectrogramAnalysis {
  readonly dominantFrequencyHz: number;
  readonly sampleRate: number;
  readonly spectrumSvg: string;
}

export async function analyzeAudioSpectrum(file: File): Promise<SpectrogramAnalysis> {
  const pcm = await decodeAudioFileToPcm(file);
  const ch = pcm.channels[0];
  const n = Math.min(512, ch.length);
  const bins = Math.floor(n / 2);
  const magnitudes = new Float32Array(bins);
  let maxMag = 0;
  let maxBin = 1;

  for (let k = 1; k < bins; k++) {
    let re = 0;
    let im = 0;
    const freq = (2 * Math.PI * k) / n;
    for (let t = 0; t < n; t++) {
      const sample = ch[t] * (0.5 - 0.5 * Math.cos((2 * Math.PI * t) / (n - 1)));
      re += sample * Math.cos(freq * t);
      im -= sample * Math.sin(freq * t);
    }
    const mag = Math.sqrt(re * re + im * im);
    magnitudes[k] = mag;
    if (mag > maxMag) { maxMag = mag; maxBin = k; }
  }

  const dominantFrequencyHz = Math.round((maxBin * pcm.sampleRate) / n);
  const w = 640;
  const h = 180;
  const barW = w / Math.max(1, bins);
  const norm = maxMag || 1;
  const rects = Array.from(magnitudes, (m, k) => {
    const bh = Math.max(1, (m / norm) * (h - 16));
    return `<rect x="${(k * barW).toFixed(1)}" y="${(h - bh).toFixed(1)}" width="${Math.max(1, barW - 0.5).toFixed(1)}" height="${bh.toFixed(1)}" fill="#0ea5e9" />`;
  }).join('');

  return {
    dominantFrequencyHz,
    sampleRate: pcm.sampleRate,
    spectrumSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${rects}</svg>`,
  };
}
