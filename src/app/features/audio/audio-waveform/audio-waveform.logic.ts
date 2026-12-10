import { decodeAudioFileToPcm } from '../../../infrastructure/media/pcm-wav';

export async function buildWaveformSvgFromAudio(file: File, barCount = 120, color = '#2563eb'): Promise<string> {
  const pcm = await decodeAudioFileToPcm(file);
  const ch = pcm.channels[0];
  const bars = Math.max(16, Math.min(240, Math.floor(barCount)));
  const blockSize = Math.max(1, Math.floor(ch.length / bars));
  const w = 720;
  const h = 180;
  const step = w / bars;
  const bw = Math.max(1.5, step * 0.65);

  const rects: string[] = [];
  for (let i = 0; i < bars; i++) {
    let peak = 0;
    const start = i * blockSize;
    const end = Math.min(ch.length, start + blockSize);
    for (let j = start; j < end; j++) {
      const a = Math.abs(ch[j]);
      if (a > peak) peak = a;
    }
    const bh = Math.max(3, peak * (h - 20));
    const x = i * step + (step - bw) / 2;
    const y = (h - bh) / 2;
    rects.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="1.5" fill="${color}" />`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${rects.join('')}</svg>`;
}
