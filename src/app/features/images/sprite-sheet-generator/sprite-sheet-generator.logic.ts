import { createZipBlob } from '../../../infrastructure/archives/zip-builder';
import { canvasToBlob, decodeImageFile } from '../../../infrastructure/images/canvas-io';

export interface SpriteFrameMeta {
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface SpriteSheetOutput {
  readonly pngBlob: Blob;
  readonly sheetWidth: number;
  readonly sheetHeight: number;
  readonly frames: readonly SpriteFrameMeta[];
  readonly cssCode: string;
  readonly jsonAtlas: string;
}

export function sanitizeSpriteClassName(fileName: string): string {
  const base = fileName.replace(/\.[^.]+$/, '').toLowerCase();
  return base.replace(/[^a-z0-9_-]+/g, '-').replace(/^-|-$/g, '') || 'sprite';
}

export function computeSpritePositions(
  items: ReadonlyArray<{ name: string; width: number; height: number }>,
  columns: number,
  paddingPx: number,
): { sheetWidth: number; sheetHeight: number; frames: SpriteFrameMeta[] } {
  const cols = Math.max(1, Math.min(items.length || 1, Math.round(columns)));
  const pad = Math.max(0, Math.round(paddingPx));
  const cellW = Math.max(...items.map((i) => i.width), 1);
  const cellH = Math.max(...items.map((i) => i.height), 1);
  const rows = Math.max(1, Math.ceil(items.length / cols));

  const frames: SpriteFrameMeta[] = items.map((item, idx) => {
    const c = idx % cols;
    const r = Math.floor(idx / cols);
    return {
      name: sanitizeSpriteClassName(item.name),
      x: c * (cellW + pad),
      y: r * (cellH + pad),
      width: item.width,
      height: item.height,
    };
  });

  return {
    sheetWidth: cols * cellW + Math.max(0, cols - 1) * pad,
    sheetHeight: rows * cellH + Math.max(0, rows - 1) * pad,
    frames,
  };
}

export function formatSpriteCss(frames: readonly SpriteFrameMeta[], sheetFile = 'spritesheet.png'): string {
  const base = `.sprite {\n  display: inline-block;\n  background-image: url("${sheetFile}");\n  background-repeat: no-repeat;\n}`;
  const items = frames.map(
    (f) =>
      `.sprite-${f.name} {\n  width: ${f.width}px;\n  height: ${f.height}px;\n  background-position: -${f.x}px -${f.y}px;\n}`,
  );
  return `${base}\n\n${items.join('\n\n')}`;
}

export async function generateSpriteSheet(
  files: readonly File[],
  columns: number,
  paddingPx: number,
): Promise<SpriteSheetOutput> {
  if (files.length < 2) {
    throw new Error('Selecciona al menos 2 imágenes para empaquetar un sprite sheet.');
  }
  const decoded = await Promise.all(files.map((f) => decodeImageFile(f)));
  try {
    const layout = computeSpritePositions(
      decoded.map((d, i) => ({ name: files[i].name, width: d.width, height: d.height })),
      columns,
      paddingPx,
    );
    const canvas = document.createElement('canvas');
    canvas.width = layout.sheetWidth;
    canvas.height = layout.sheetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Contexto 2D no disponible.');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    layout.frames.forEach((frame, i) => {
      ctx.drawImage(decoded[i].source, frame.x, frame.y, frame.width, frame.height);
    });

    const pngBlob = await canvasToBlob(canvas, 'png');
    const cssCode = formatSpriteCss(layout.frames);
    const jsonAtlas = JSON.stringify(
      {
        meta: { image: 'spritesheet.png', width: layout.sheetWidth, height: layout.sheetHeight },
        frames: layout.frames,
      },
      null,
      2,
    );

    return {
      pngBlob,
      sheetWidth: layout.sheetWidth,
      sheetHeight: layout.sheetHeight,
      frames: layout.frames,
      cssCode,
      jsonAtlas,
    };
  } finally {
    decoded.forEach((d) => d.dispose());
  }
}

export async function buildSpriteZip(output: SpriteSheetOutput): Promise<Blob> {
  return createZipBlob([
    { name: 'spritesheet.png', blob: output.pngBlob },
    { name: 'spritesheet.css', blob: new Blob([output.cssCode], { type: 'text/css;charset=utf-8' }) },
    { name: 'spritesheet.json', blob: new Blob([output.jsonAtlas], { type: 'application/json;charset=utf-8' }) },
  ]);
}
