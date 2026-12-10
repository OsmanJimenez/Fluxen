import { runMediabunnyConversion } from '../../../infrastructure/media/video-pipeline';

export async function trimVideoSegment(file: File, startSec: number, endSec: number, onProgress?: (p: number) => void): Promise<{ blob: Blob; outputName: string }> {
  if (endSec <= startSec) throw new Error('El segundo de fin debe ser mayor al de inicio.');
  const res = await runMediabunnyConversion(file, { target: 'mp4', trimStart: startSec, trimEnd: endSec }, onProgress);
  return { blob: res.blob, outputName: `${file.name.replace(/\.[^.]+$/, '')}-trim.${res.ext}` };
}
