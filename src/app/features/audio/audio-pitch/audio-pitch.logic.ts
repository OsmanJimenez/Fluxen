import {
  decodeAudioFileToPcm,
  encodePcmToWavBlob,
  resamplePcmLinear,
  timeStretchOla,
} from '../../../infrastructure/media/pcm-wav';

export async function shiftAudioPitchSemitones(
  file: File,
  semitones: number,
): Promise<{ blob: Blob; summary: string; duration: number }> {
  const pcm = await decodeAudioFileToPcm(file);
  const pitchRatio = Math.pow(2, semitones / 12);
  // 1) Time-stretch by 1/pitchRatio, then 2) resample by pitchRatio -> pitch shifts while duration stays constant!
  const stretched = timeStretchOla(pcm.channels, 1 / pitchRatio, pcm.sampleRate);
  const shifted = resamplePcmLinear(stretched, pitchRatio);
  const duration = shifted[0].length / pcm.sampleRate;
  return {
    blob: encodePcmToWavBlob(shifted, pcm.sampleRate),
    summary: `${semitones >= 0 ? '+' : ''}${semitones} semitonos · ${duration.toFixed(2)}s`,
    duration,
  };
}
