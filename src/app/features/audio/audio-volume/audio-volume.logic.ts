import { computePeakAndRms, decodeAudioFileToPcm, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export async function adjustAudioVolume(file: File, gainDb: number): Promise<{ blob: Blob; summary: string }> {
  const pcm = await decodeAudioFileToPcm(file);
  const linear = Math.pow(10, gainDb / 20);
  const outChannels = pcm.channels.map((ch) => {
    const out = new Float32Array(ch.length);
    for (let i = 0; i < ch.length; i++) out[i] = Math.max(-1, Math.min(1, ch[i] * linear));
    return out;
  });
  const stats = computePeakAndRms(outChannels);
  return {
    blob: encodePcmToWavBlob(outChannels, pcm.sampleRate),
    summary: `Ganancia ${gainDb >= 0 ? '+' : ''}${gainDb} dB · Pico ${stats.peakDb} dBFS`,
  };
}
