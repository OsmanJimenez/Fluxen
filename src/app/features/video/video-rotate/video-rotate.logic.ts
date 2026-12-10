import { runMediabunnyConversion } from '../../../infrastructure/media/video-pipeline';

export async function rotateVideoFile(file: File, rotate: 90 | 180 | 270, onProgress?: (p: number) => void): Promise<{ blob: Blob; outputName: string }> {
  const res = await runMediabunnyConversion(file, { target: 'mp4', rotate }, onProgress);
  return { blob: res.blob, outputName: `${file.name.replace(/\.[^.]+$/, '')}-rot${rotate}.${res.ext}` };
}
