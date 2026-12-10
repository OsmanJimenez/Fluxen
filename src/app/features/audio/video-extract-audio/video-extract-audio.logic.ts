import { runMediabunnyConversion } from '../../../infrastructure/media/video-pipeline';

export async function extractAudioTrackFromVideo(
  file: File,
  target: 'wav' | 'm4a' | 'ogg' = 'wav',
  onProgress?: (p: number) => void,
): Promise<{ blob: Blob; outputName: string }> {
  const res = await runMediabunnyConversion(file, { target, audioOnly: true }, onProgress);
  return { blob: res.blob, outputName: `${file.name.replace(/\.[^.]+$/, '')}-audio.${res.ext}` };
}
