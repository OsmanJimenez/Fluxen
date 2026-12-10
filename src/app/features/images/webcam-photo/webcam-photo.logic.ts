import { canvasToBlob } from '../../../infrastructure/images/canvas-io';

export interface CapturedShot {
  readonly id: string;
  readonly timestamp: string;
  readonly width: number;
  readonly height: number;
  readonly blob: Blob;
  readonly url: string;
}

export function isCameraApiSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices !== 'undefined' &&
    typeof navigator.mediaDevices.getUserMedia === 'function'
  );
}

export function formatShotFileName(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
  return `webcam-${stamp}.png`;
}

export async function captureVideoFrameToPng(
  video: HTMLVideoElement,
  mirror: boolean,
): Promise<{ blob: Blob; width: number; height: number }> {
  const width = video.videoWidth || 1280;
  const height = video.videoHeight || 720;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Contexto 2D no disponible.');

  ctx.save();
  if (mirror) {
    ctx.translate(width, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(video, 0, 0, width, height);
  ctx.restore();

  const blob = await canvasToBlob(canvas, 'png');
  return { blob, width, height };
}
