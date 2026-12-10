import { runMediabunnyConversion } from '../../../infrastructure/media/video-pipeline';

export type AudioTargetFormat = 'wav' | 'ogg' | 'm4a';

export async function convertAudioFormat(
  file: File,
  target: AudioTargetFormat,
  onProgress?: (p: number) => void,
): Promise<{ blob: Blob; outputName: string }> {
  const res = await runMediabunnyConversion(file, { target, audioOnly: true }, onProgress);
  return { blob: res.blob, outputName: `${file.name.replace(/\.[^.]+$/, '')}.${res.ext}` };
}
