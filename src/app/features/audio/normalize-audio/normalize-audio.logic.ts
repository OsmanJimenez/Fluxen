import { computePeakAndRms, decodeAudioFileToPcm, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export async function normalizeAudioPeak(file: File, targetDb = -1): Promise<{ blob: Blob; summary: string }> {
  const pcm = await decodeAudioFileToPcm(file);
  const { peak } = computePeakAndRms(pcm.channels);
  if (peak < 1e-6) throw new Error('El audio es completamente silencioso; no se puede normalizar.');
  const targetLinear = Math.pow(10, Math.min(0, targetDb) / 20);
  const scale = targetLinear / peak;
  const outChannels = pcm.channels.map((ch) => {
    const out = new Float32Array(ch.length);
    for (let i = 0; i < ch.length; i++) out[i] = Math.max(-1, Math.min(1, ch[i] * scale));
    return out;
  });
  const after = computePeakAndRms(outChannels);
  return {
    blob: encodePcmToWavBlob(outChannels, pcm.sampleRate),
    summary: `Normalizado a ${after.peakDb} dBFS (factor ${scale.toFixed(2)}×)`,
  };
}
