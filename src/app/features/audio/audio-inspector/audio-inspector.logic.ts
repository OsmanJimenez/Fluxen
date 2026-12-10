import { computePeakAndRms, decodeAudioFileToPcm } from '../../../infrastructure/media/pcm-wav';

export interface AudioInspectorReport {
  readonly fileName: string;
  readonly byteSize: number;
  readonly durationSec: number;
  readonly sampleRate: number;
  readonly channels: number;
  readonly peakDb: number;
  readonly rmsDb: number;
}

export async function inspectAudioFile(file: File): Promise<AudioInspectorReport> {
  const pcm = await decodeAudioFileToPcm(file);
  const levels = computePeakAndRms(pcm.channels);
  return {
    fileName: file.name,
    byteSize: file.size,
    durationSec: Math.round(pcm.duration * 100) / 100,
    sampleRate: pcm.sampleRate,
    channels: pcm.channels.length,
    peakDb: levels.peakDb,
    rmsDb: levels.rmsDb,
  };
}
