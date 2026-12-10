import { decodeAudioFileToPcm, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export async function applyAudioFade(
  file: File,
  fadeInSec: number,
  fadeOutSec: number,
): Promise<{ blob: Blob; summary: string }> {
  const pcm = await decodeAudioFileToPcm(file);
  const inSamples = Math.max(0, Math.round(fadeInSec * pcm.sampleRate));
  const outSamples = Math.max(0, Math.round(fadeOutSec * pcm.sampleRate));

  const processed = pcm.channels.map((ch) => {
    const out = new Float32Array(ch);
    const len = out.length;
    const effIn = Math.min(inSamples, len);
    for (let i = 0; i < effIn; i++) out[i] *= i / Math.max(1, effIn);
    const effOut = Math.min(outSamples, len);
    for (let i = 0; i < effOut; i++) {
      const idx = len - 1 - i;
      out[idx] *= i / Math.max(1, effOut);
    }
    return out;
  });

  return {
    blob: encodePcmToWavBlob(processed, pcm.sampleRate),
    summary: `Fade In ${fadeInSec}s / Fade Out ${fadeOutSec}s · ${pcm.duration.toFixed(1)}s`,
  };
}
