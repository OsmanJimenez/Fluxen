import { runMediabunnyConversion } from '../../../infrastructure/media/video-pipeline';

export async function convertVideoContainer(file: File, target: 'mp4' | 'webm', onProgress?: (p: number) => void): Promise<{ blob: Blob; outputName: string }> {
  const res = await runMediabunnyConversion(file, { target }, onProgress);
  return { blob: res.blob, outputName: `${file.name.replace(/\.[^.]+$/, '')}.${res.ext}` };
}
