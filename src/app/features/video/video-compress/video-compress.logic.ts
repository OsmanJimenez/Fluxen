import { runMediabunnyConversion } from '../../../infrastructure/media/video-pipeline';

export async function compressVideoFile(file: File, bitrateKbps: number, height: number, onProgress?: (p: number) => void): Promise<{ blob: Blob; outputName: string }> {
  const res = await runMediabunnyConversion(file, { target: 'mp4', height, videoBitrate: Math.max(200, bitrateKbps) * 1000 }, onProgress);
  return { blob: res.blob, outputName: `${file.name.replace(/\.[^.]+$/, '')}-compressed.${res.ext}` };
}
