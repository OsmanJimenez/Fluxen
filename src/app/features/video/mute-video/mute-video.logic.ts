import { runMediabunnyConversion } from '../../../infrastructure/media/video-pipeline';

export async function removeAudioFromVideo(file: File, onProgress?: (p: number) => void): Promise<{ blob: Blob; outputName: string }> {
  const res = await runMediabunnyConversion(file, { target: 'mp4', muteAudio: true }, onProgress);
  return { blob: res.blob, outputName: `${file.name.replace(/\.[^.]+$/, '')}-muted.${res.ext}` };
}
