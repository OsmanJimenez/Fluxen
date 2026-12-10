import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export interface ContactSheetOptions {
  readonly columns: number;
  readonly cellSizePx: number;
  readonly gapPx: number;
  readonly showFilenames: boolean;
  readonly bgColor: string;
  readonly textColor: string;
  readonly format: CanvasOutputFormat;
}

export function computeContactSheetDimensions(
  itemCount: number,
  columns: number,
  cellSizePx: number,
  gapPx: number,
  showFilenames: boolean,
): { width: number; height: number; rows: number } {
  const safeCols = Math.max(1, Math.min(8, Math.round(columns)));
  const rows = Math.max(1, Math.ceil(itemCount / safeCols));
  const captionH = showFilenames ? 28 : 0;
  const pad = gapPx;
  const width = pad * 2 + safeCols * cellSizePx + Math.max(0, safeCols - 1) * gapPx;
  const height = pad * 2 + rows * (cellSizePx + captionH) + Math.max(0, rows - 1) * gapPx;
  return { width, height, rows };
}

export async function renderContactSheet(
  files: readonly File[],
  options: ContactSheetOptions,
): Promise<{ blob: Blob; width: number; height: number }> {
  if (files.length === 0) {
    throw new Error('Selecciona al menos una imagen para crear la hoja de contactos.');
  }
  const decoded = await Promise.all(files.map((f) => decodeImageFile(f)));
  try {
    const cols = Math.max(1, Math.min(8, Math.round(options.columns)));
    const cell = Math.max(100, Math.min(600, Math.round(options.cellSizePx)));
    const gap = Math.max(4, Math.min(48, Math.round(options.gapPx)));
    const captionH = options.showFilenames ? 28 : 0;
    const dims = computeContactSheetDimensions(files.length, cols, cell, gap, options.showFilenames);

    const canvas = document.createElement('canvas');
    canvas.width = dims.width;
    canvas.height = dims.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');

    ctx.fillStyle = options.bgColor;
    ctx.fillRect(0, 0, dims.width, dims.height);

    decoded.forEach((img, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const x = gap + c * (cell + gap);
      const y = gap + r * (cell + captionH + gap);

      const scale = Math.min(cell / img.width, cell / img.height);
      const dw = Math.round(img.width * scale);
      const dh = Math.round(img.height * scale);
      const dx = x + Math.round((cell - dw) / 2);
      const dy = y + Math.round((cell - dh) / 2);

      ctx.drawImage(img.source, dx, dy, dw, dh);

      if (options.showFilenames) {
        ctx.fillStyle = options.textColor;
        ctx.font = '600 13px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(files[idx].name, x + cell / 2, y + cell + captionH / 2, cell - 8);
      }
    });

    const blob = await canvasToBlob(canvas, options.format, 0.92);
    return { blob, width: dims.width, height: dims.height };
  } finally {
    decoded.forEach((d) => d.dispose());
  }
}
