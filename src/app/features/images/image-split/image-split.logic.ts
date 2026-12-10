import { createZipBlob } from '../../../infrastructure/archives/zip-builder';
import {
  CanvasOutputFormat,
  canvasToBlob,
  decodeImageFile,
} from '../../../infrastructure/images/canvas-io';

export interface SplitTileSpec {
  readonly row: number;
  readonly col: number;
  readonly sx: number;
  readonly sy: number;
  readonly sw: number;
  readonly sh: number;
  readonly fileName: string;
}

export function computeSplitGrid(
  width: number,
  height: number,
  rows: number,
  cols: number,
  format: CanvasOutputFormat,
): SplitTileSpec[] {
  const safeR = Math.max(1, Math.min(10, Math.round(rows)));
  const safeC = Math.max(1, Math.min(10, Math.round(cols)));
  const tileW = Math.floor(width / safeC);
  const tileH = Math.floor(height / safeR);
  if (tileW <= 0 || tileH <= 0) {
    throw new Error('La imagen es demasiado pequeña para dividirse en esa cuadrícula.');
  }

  const tiles: SplitTileSpec[] = [];
  for (let r = 0; r < safeR; r++) {
    for (let c = 0; c < safeC; c++) {
      const sx = c * tileW;
      const sy = r * tileH;
      const sw = c === safeC - 1 ? width - sx : tileW;
      const sh = r === safeR - 1 ? height - sy : tileH;
      tiles.push({
        row: r + 1,
        col: c + 1,
        sx,
        sy,
        sw,
        sh,
        fileName: `tile-r${r + 1}-c${c + 1}.${format}`,
      });
    }
  }
  return tiles;
}

export async function splitImageToZip(
  file: File,
  rows: number,
  cols: number,
  format: CanvasOutputFormat,
): Promise<{ zipBlob: Blob; tileCount: number }> {
  const decoded = await decodeImageFile(file);
  try {
    const specs = computeSplitGrid(decoded.width, decoded.height, rows, cols, format);
    const entries: Array<{ name: string; blob: Blob }> = [];

    for (const tile of specs) {
      const canvas = document.createElement('canvas');
      canvas.width = tile.sw;
      canvas.height = tile.sh;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Contexto 2D no disponible.');
      ctx.drawImage(decoded.source, tile.sx, tile.sy, tile.sw, tile.sh, 0, 0, tile.sw, tile.sh);
      const blob = await canvasToBlob(canvas, format, 0.92);
      entries.push({ name: tile.fileName, blob });
    }

    const zipBlob = await createZipBlob(entries);
    return { zipBlob, tileCount: entries.length };
  } finally {
    decoded.dispose();
  }
}
