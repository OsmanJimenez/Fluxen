export interface AspectRatioAnalysis {
  readonly width: number;
  readonly height: number;
  readonly ratioW: number;
  readonly ratioH: number;
  readonly ratioLabel: string;
  readonly decimalRatio: number;
  readonly orientation: 'Paisaje (Horizontal)' | 'Retrato (Vertical)' | 'Cuadrado';
  readonly megapixels: number;
  readonly cssAspectRatio: string;
}

export interface AspectPreset {
  readonly label: string;
  readonly width: number;
  readonly height: number;
}

export const ASPECT_PRESETS: readonly AspectPreset[] = [
  { label: '16:9 Full HD', width: 1920, height: 1080 },
  { label: '16:9 4K UHD', width: 3840, height: 2160 },
  { label: '9:16 Vertical / Story', width: 1080, height: 1920 },
  { label: '1:1 Cuadrado', width: 1080, height: 1080 },
  { label: '4:3 Clásico', width: 1600, height: 1200 },
  { label: '21:9 Ultrawide', width: 2560, height: 1080 },
  { label: '4:5 Instagram', width: 1080, height: 1350 },
];

export function computeGcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x || 1;
}

export function analyzeAspectRatio(width: number, height: number): AspectRatioAnalysis {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new Error('El ancho y el alto deben ser números positivos mayores a cero.');
  }
  const w = Math.round(width);
  const h = Math.round(height);
  const g = computeGcd(w, h);
  const ratioW = w / g;
  const ratioH = h / g;
  const orientation = w === h ? 'Cuadrado' : w > h ? 'Paisaje (Horizontal)' : 'Retrato (Vertical)';

  return {
    width: w,
    height: h,
    ratioW,
    ratioH,
    ratioLabel: `${ratioW}:${ratioH}`,
    decimalRatio: Number((w / h).toFixed(4)),
    orientation,
    megapixels: Number(((w * h) / 1_000_000).toFixed(2)),
    cssAspectRatio: `aspect-ratio: ${ratioW} / ${ratioH};`,
  };
}

export function scaleHeightForWidth(targetWidth: number, ratioW: number, ratioH: number): number {
  if (targetWidth <= 0 || ratioW <= 0 || ratioH <= 0) throw new Error('Valores inválidos para escalar.');
  return Math.max(1, Math.round((targetWidth * ratioH) / ratioW));
}

export function scaleWidthForHeight(targetHeight: number, ratioW: number, ratioH: number): number {
  if (targetHeight <= 0 || ratioW <= 0 || ratioH <= 0) throw new Error('Valores inválidos para escalar.');
  return Math.max(1, Math.round((targetHeight * ratioW) / ratioH));
}
