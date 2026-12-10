import { decodeAudioFileToPcm, encodePcmToWavBlob } from '../../../infrastructure/media/pcm-wav';

export type ChannelMixMode = 'to-mono' | 'to-stereo' | 'swap-lr' | 'left-only' | 'right-only';

export async function convertAudioChannels(
  file: File,
  mode: ChannelMixMode,
): Promise<{ blob: Blob; summary: string; outputChannels: number }> {
  const pcm = await decodeAudioFileToPcm(file);
  const left = pcm.channels[0];
  const right = pcm.channels[1] ?? left;
  let out: Float32Array[];

  if (mode === 'to-mono') {
    const mono = new Float32Array(left.length);
    for (let i = 0; i < left.length; i++) mono[i] = (left[i] + right[i]) * 0.5;
    out = [mono];
  } else if (mode === 'to-stereo') {
    out = [new Float32Array(left), new Float32Array(right)];
  } else if (mode === 'swap-lr') {
    out = [new Float32Array(right), new Float32Array(left)];
  } else if (mode === 'left-only') {
    out = [new Float32Array(left)];
  } else {
    out = [new Float32Array(right)];
  }

  return {
    blob: encodePcmToWavBlob(out, pcm.sampleRate),
    summary: `${pcm.channels.length} ch → ${out.length} ch (${mode})`,
    outputChannels: out.length,
  };
}
