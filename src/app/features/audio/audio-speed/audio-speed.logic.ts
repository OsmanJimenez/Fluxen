import { decodeAudioFileToPcm, encodePcmToWavBlob, resamplePcmLinear } from '../../../infrastructure/media/pcm-wav';

export async function changeAudioSpeed(file: File, speed: number): Promise<{ blob: Blob; summary: string; duration: number }> {
  const pcm = await decodeAudioFileToPcm(file);
  const resampled = resamplePcmLinear(pcm.channels, speed);
  const duration = resampled[0].length / pcm.sampleRate;
  return {
    blob: encodePcmToWavBlob(resampled, pcm.sampleRate),
    summary: `${speed}× · ${pcm.duration.toFixed(2)}s → ${duration.toFixed(2)}s`,
    duration,
  };
}
