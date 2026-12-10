import { runMediabunnyConversion } from '../../../infrastructure/media/video-pipeline';

export async function resizeVideoFile(file: File, width: number, height: number, onProgress?: (p: number) => void): Promise<{ blob: Blob; outputName: string }> {
  const res = await runMediabunnyConversion(file, { target: 'mp4', width: Math.round(width / 2) * 2, height: Math.round(height / 2) * 2 }, onProgress);
  return { blob: res.blob, outputName: `${file.name.replace(/\.[^.]+$/, '')}-${width}x${height}.${res.ext}` };
}
