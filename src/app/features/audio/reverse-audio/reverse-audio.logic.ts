import { decodeAudioFileToPcm, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export async function reverseAudioClip(file: File): Promise<{ blob: Blob; summary: string }> {
  const pcm = await decodeAudioFileToPcm(file);
  const reversed = pcm.channels.map((ch) => {
    const out = new Float32Array(ch.length);
    for (let i = 0; i < ch.length; i++) out[i] = ch[ch.length - 1 - i];
    return out;
  });
  return {
    blob: encodePcmToWavBlob(reversed, pcm.sampleRate),
    summary: `Audio invertido · ${pcm.duration.toFixed(2)}s`,
  };
}
