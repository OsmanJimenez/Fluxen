import { decodeAudioFileToPcm, encodePcmToWavBlob, timeStretchOla } from '../../../infrastructure/media/pcm-wav';

export async function changeAudioTempoKeepPitch(
  file: File,
  tempo: number,
): Promise<{ blob: Blob; summary: string; duration: number }> {
  const pcm = await decodeAudioFileToPcm(file);
  const stretched = timeStretchOla(pcm.channels, tempo, pcm.sampleRate);
  const duration = stretched[0].length / pcm.sampleRate;
  return {
    blob: encodePcmToWavBlob(stretched, pcm.sampleRate),
    summary: `Tempo ${tempo}× (tono conservado) · ${duration.toFixed(2)}s`,
    duration,
  };
}
