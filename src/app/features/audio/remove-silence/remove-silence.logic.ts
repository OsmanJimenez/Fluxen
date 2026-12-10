import { decodeAudioFileToPcm, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export async function stripAudioSilence(
  file: File,
  thresholdDb = -40,
): Promise<{ blob: Blob; summary: string; outputDuration: number }> {
  const pcm = await decodeAudioFileToPcm(file);
  const threshold = Math.pow(10, thresholdDb / 20);
  const win = Math.max(64, Math.floor(pcm.sampleRate * 0.02)); // 20ms windows
  const len = pcm.channels[0]?.length ?? 0;

  const keepFlags: boolean[] = [];
  for (let start = 0; start < len; start += win) {
    const end = Math.min(len, start + win);
    let maxAmp = 0;
    for (const ch of pcm.channels) {
      for (let i = start; i < end; i++) {
        const a = Math.abs(ch[i]);
        if (a > maxAmp) maxAmp = a;
      }
    }
    keepFlags.push(maxAmp >= threshold);
  }

  let keptSamples = 0;
  keepFlags.forEach((keep, wIdx) => {
    if (keep) keptSamples += Math.min(win, len - wIdx * win);
  });
  if (keptSamples === 0) throw new Error('Todo el audio está por debajo del umbral de silencio configurado.');

  const outChannels = pcm.channels.map((ch) => {
    const out = new Float32Array(keptSamples);
    let pos = 0;
    keepFlags.forEach((keep, wIdx) => {
      if (!keep) return;
      const start = wIdx * win;
      const end = Math.min(len, start + win);
      out.set(ch.subarray(start, end), pos);
      pos += end - start;
    });
    return out;
  });

  const outputDuration = keptSamples / pcm.sampleRate;
  return {
    blob: encodePcmToWavBlob(outChannels, pcm.sampleRate),
    summary: `${pcm.duration.toFixed(2)}s → ${outputDuration.toFixed(2)}s (umbral ${thresholdDb} dBFS)`,
    outputDuration,
  };
}
