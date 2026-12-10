import { decodeAudioFileToPcm, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export async function trimAudioClip(
  file: File,
  startSec: number,
  endSec: number,
): Promise<{ blob: Blob; summary: string; duration: number }> {
  const pcm = await decodeAudioFileToPcm(file);
  const start = Math.max(0, Math.floor(startSec * pcm.sampleRate));
  const end = Math.min(pcm.channels[0]?.length ?? 0, Math.floor(endSec * pcm.sampleRate));
  if (end <= start) throw new Error('El tiempo final debe ser mayor que el inicial y dentro de la duración del audio.');

  const sliced = pcm.channels.map((ch) => ch.slice(start, end));
  const duration = (end - start) / pcm.sampleRate;
  return {
    blob: encodePcmToWavBlob(sliced, pcm.sampleRate),
    summary: `Recortado: ${duration.toFixed(2)}s (${startSec}s → ${endSec}s)`,
    duration,
  };
}
