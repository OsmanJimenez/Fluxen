import { decodeAudioFileToPcm, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export async function joinAudioClips(
  files: readonly File[],
  gapMs = 250,
): Promise<{ blob: Blob; totalDuration: number }> {
  if (files.length < 2) throw new Error('Selecciona al menos 2 archivos de audio para unir.');
  const decoded = await Promise.all(files.map((f) => decodeAudioFileToPcm(f)));
  const sampleRate = decoded[0].sampleRate;
  const maxCh = Math.max(...decoded.map((d) => d.channels.length));
  const gapSamples = Math.max(0, Math.round((gapMs / 1000) * sampleRate));

  const totalLen =
    decoded.reduce((acc, d) => acc + (d.channels[0]?.length ?? 0), 0) +
    gapSamples * (decoded.length - 1);

  const out = Array.from({ length: maxCh }, () => new Float32Array(totalLen));
  let offset = 0;
  decoded.forEach((clip, idx) => {
    const len = clip.channels[0]?.length ?? 0;
    for (let ch = 0; ch < maxCh; ch++) {
      const src = clip.channels[ch] ?? clip.channels[0];
      out[ch].set(src, offset);
    }
    offset += len + (idx < decoded.length - 1 ? gapSamples : 0);
  });

  return { blob: encodePcmToWavBlob(out, sampleRate), totalDuration: totalLen / sampleRate };
}
