import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export interface MemeConfig {
  readonly topText: string;
  readonly bottomText: string;
  readonly uppercase: boolean;
  readonly fontSizeScale: number;
  readonly strokeWidthPx: number;
  readonly format: CanvasOutputFormat;
}

export function wrapMemeLines(text: string, maxCharsPerLine = 26): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let cur = words[0];
  for (let i = 1; i < words.length; i++) {
    if (cur.length + 1 + words[i].length <= maxCharsPerLine) {
      cur += ` ${words[i]}`;
    } else {
      lines.push(cur);
      cur = words[i];
    }
  }
  lines.push(cur);
  return lines;
}

export async function renderMemeImage(file: File, config: MemeConfig): Promise<Blob> {
  const decoded = await decodeImageFile(file);
  try {
    const w = decoded.width;
    const h = decoded.height;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    ctx.drawImage(decoded.source, 0, 0, w, h);

    const fontSize = Math.max(20, Math.round((w / 12) * Math.max(0.5, Math.min(2, config.fontSizeScale))));
    ctx.font = `900 ${fontSize}px Impact, "Arial Black", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = Math.max(2, Math.round(config.strokeWidthPx));
    ctx.lineJoin = 'round';

    const prep = (s: string) => (config.uppercase ? s.toUpperCase() : s);
    const padY = Math.round(h * 0.04);
    const lineH = Math.round(fontSize * 1.12);

    const topLines = wrapMemeLines(prep(config.topText));
    ctx.textBaseline = 'top';
    topLines.forEach((line, i) => {
      const y = padY + i * lineH;
      ctx.strokeText(line, w / 2, y, w * 0.94);
      ctx.fillText(line, w / 2, y, w * 0.94);
    });

    const bottomLines = wrapMemeLines(prep(config.bottomText));
    ctx.textBaseline = 'bottom';
    bottomLines.forEach((line, i) => {
      const y = h - padY - (bottomLines.length - 1 - i) * lineH;
      ctx.strokeText(line, w / 2, y, w * 0.94);
      ctx.fillText(line, w / 2, y, w * 0.94);
    });

    return await canvasToBlob(canvas, config.format, 0.92);
  } finally {
    decoded.dispose();
  }
}
