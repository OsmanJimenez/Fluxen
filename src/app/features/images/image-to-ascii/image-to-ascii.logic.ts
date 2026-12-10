import { decodeImageFile } from '../../../infrastructure/images/canvas-io';

export type AsciiCharset = 'standard' | 'detailed' | 'blocks';

const CHARSETS: Record<AsciiCharset, string> = {
  standard: '@%#*+=-:. ',
  detailed: '$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/|()1{}[]?-_+~<>i!lI;:,"^`\'. ',
  blocks: '█▓▒░ ',
};

export function rgbaToAsciiArt(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  charset: AsciiCharset = 'standard',
  invert = false,
): string {
  const ramp = CHARSETS[charset];
  const lines: string[] = [];

  for (let y = 0; y < height; y++) {
    let row = '';
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const a = rgba[idx + 3];
      if (a < 32) {
        row += ' ';
        continue;
      }
      const luma = (0.299 * rgba[idx] + 0.587 * rgba[idx + 1] + 0.114 * rgba[idx + 2]) / 255;
      const norm = invert ? 1 - luma : luma;
      const charIdx = Math.min(ramp.length - 1, Math.max(0, Math.floor(norm * (ramp.length - 1))));
      row += ramp[charIdx];
    }
    lines.push(row);
  }
  return lines.join('\n');
}

export async function convertImageFileToAscii(
  file: File,
  columns: number,
  charset: AsciiCharset,
  invert: boolean,
): Promise<string> {
  const decoded = await decodeImageFile(file);
  try {
    const w = Math.max(20, Math.min(180, Math.round(columns)));
    // Monospace characters are roughly twice as tall as wide
    const h = Math.max(10, Math.round((decoded.height / decoded.width) * w * 0.5));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');
    ctx.drawImage(decoded.source, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    return rgbaToAsciiArt(data, w, h, charset, invert);
  } finally {
    decoded.dispose();
  }
}
