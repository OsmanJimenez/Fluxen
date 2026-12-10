import { inspectMediaWithMediabunny, runMediabunnyConversion } from '../../../infrastructure/media/video-pipeline';

export type VideoCropAspect = '1:1' | '9:16' | '4:5' | '16:9';

export function computeCenteredVideoCrop(srcW: number, srcH: number, aspect: VideoCropAspect): { left: number; top: number; width: number; height: number } {
  const ratios: Record<VideoCropAspect, number> = { '1:1': 1, '9:16': 9 / 16, '4:5': 4 / 5, '16:9': 16 / 9 };
  const targetRatio = ratios[aspect];
  let w = srcW;
  let h = srcH;
  if (srcW / srcH > targetRatio) {
    w = Math.floor((srcH * targetRatio) / 2) * 2;
  } else {
    h = Math.floor((srcW / targetRatio) / 2) * 2;
  }
  return {
    left: Math.floor(((srcW - w) / 2) / 2) * 2,
    top: Math.floor(((srcH - h) / 2) / 2) * 2,
    width: Math.max(16, w),
    height: Math.max(16, h),
  };
}

export async function cropVideoAspect(file: File, aspect: VideoCropAspect, onProgress?: (p: number) => void): Promise<{ blob: Blob; outputName: string }> {
  const meta = await inspectMediaWithMediabunny(file);
  if (!meta.width || !meta.height) throw new Error('No se pudieron leer las dimensiones del video.');
  const crop = computeCenteredVideoCrop(meta.width, meta.height, aspect);
  const res = await runMediabunnyConversion(file, { target: 'mp4', crop }, onProgress);
  return { blob: res.blob, outputName: `${file.name.replace(/\.[^.]+$/, '')}-crop-${aspect.replace(':', 'x')}.${res.ext}` };
}
