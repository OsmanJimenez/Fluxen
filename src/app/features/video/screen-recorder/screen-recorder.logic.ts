export function pickSupportedVideoMime(): string {
  if (typeof MediaRecorder === 'undefined') return 'video/webm';
  const list = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
  return list.find((m) => MediaRecorder.isTypeSupported(m)) ?? '';
}
