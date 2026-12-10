import { canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';

export type CvdType = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia';

const CVD_MATRICES: Record<CvdType, readonly number[]> = {
  normal: [1, 0, 0, 0, 1, 0, 0, 0, 1],
  protanopia: [0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758],
  deuteranopia: [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
  tritanopia: [0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525],
  achromatopsia: [0.299, 0.587, 0.114, 0.299, 0.587, 0.114, 0.299, 0.587, 0.114],
};

export const CVD_TEST_PALETTE: readonly string[] = [
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#06b6d4',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
];

export function simulateCvdRgb(r: number, g: number, b: number, type: CvdType): [number, number, number] {
  const m = CVD_MATRICES[type];
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return [
    clamp(r * m[0] + g * m[1] + b * m[2]),
    clamp(r * m[3] + g * m[4] + b * m[5]),
    clamp(r * m[6] + g * m[7] + b * m[8]),
  ];
}

export function simulateCvdHex(hex: string, type: CvdType): string {
  const clean = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return hex;
  const [r, g, b] = simulateCvdRgb(
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
    type,
  );
  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function simulateCvdBuffer(rgba: Uint8ClampedArray, type: CvdType): Uint8ClampedArray {
  const out = new Uint8ClampedArray(rgba.length);
  for (let i = 0; i < rgba.length; i += 4) {
    const [r, g, b] = simulateCvdRgb(rgba[i], rgba[i + 1], rgba[i + 2], type);
    out[i] = r;
    out[i + 1] = g;
    out[i + 2] = b;
    out[i + 3] = rgba[i + 3];
  }
  return out;
}

export async function simulateCvdImage(file: File, type: CvdType): Promise<Blob> {
  const decoded = await decodeImageFile(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = decoded.width;
    canvas.height = decoded.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');
    ctx.drawImage(decoded.source, 0, 0);
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    imgData.data.set(simulateCvdBuffer(imgData.data, type));
    ctx.putImageData(imgData, 0, 0);
    return await canvasToBlob(canvas, 'png');
  } finally {
    decoded.dispose();
  }
}
