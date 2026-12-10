export type PdfImageFormat = 'png' | 'jpg' | 'webp';

export interface PdfTextItemLike {
  readonly str: string;
  readonly transform?: readonly number[];
  readonly height?: number;
  readonly hasEOL?: boolean;
}

export interface PdfPageWordStats {
  readonly page: number;
  readonly words: number;
  readonly characters: number;
  readonly charactersNoSpaces: number;
  readonly lines: number;
}

export interface PdfWordCountReport {
  readonly kind: 'pdf-word-count';
  readonly fileName: string;
  readonly totalPages: number;
  readonly totalWords: number;
  readonly totalCharacters: number;
  readonly totalCharactersNoSpaces: number;
  readonly totalLines: number;
  readonly estimatedReadingMinutes: number;
  readonly isScannedOrEmpty: boolean;
  readonly pages: readonly PdfPageWordStats[];
}

export interface PdfTextExtractionReport {
  readonly kind: 'pdf-text';
  readonly fileName: string;
  readonly totalPages: number;
  readonly totalWords: number;
  readonly isScannedOrEmpty: boolean;
  readonly fullText: string;
  readonly pages: readonly { readonly page: number; readonly text: string }[];
}

export interface PdfHtmlBlock {
  readonly tag: 'h1' | 'h2' | 'h3' | 'p';
  readonly text: string;
}

export interface PdfHtmlExtractionReport {
  readonly kind: 'pdf-html';
  readonly fileName: string;
  readonly totalPages: number;
  readonly totalBlocks: number;
  readonly isScannedOrEmpty: boolean;
  readonly bodyHtml: string;
  readonly fullHtml: string;
}

export interface ValidatedPdfRenderParams {
  readonly format: PdfImageFormat;
  readonly mimeType: 'image/png' | 'image/jpeg' | 'image/webp';
  readonly extension: PdfImageFormat;
  readonly scale: number;
  readonly quality: number;
  readonly backgroundColor: string;
}

export const MAX_PDF_CANVAS_PIXELS = 25_000_000;

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validatePdfRenderParams(
  params: Readonly<Record<string, unknown>>,
  forcedFormat?: PdfImageFormat
): ValidatedPdfRenderParams {
  const rawFormat = forcedFormat ?? String(params['format'] ?? 'png').toLowerCase();
  if (rawFormat !== 'png' && rawFormat !== 'jpg' && rawFormat !== 'webp') {
    throw new Error(`Formato de salida inválido: "${rawFormat}". Formatos permitidos: png, jpg, webp.`);
  }

  const rawScale = Number(params['scale'] ?? 1.5);
  if (!Number.isFinite(rawScale) || rawScale < 0.25 || rawScale > 4) {
    throw new Error(`Escala inválida (${params['scale']}). Debe ser un número entre 0.25 y 4.`);
  }

  const rawQuality = Number(params['quality'] ?? 90);
  if (!Number.isFinite(rawQuality) || rawQuality < 10 || rawQuality > 100) {
    throw new Error(`Calidad inválida (${params['quality']}). Debe estar entre 10 y 100.`);
  }

  const bg = String(params['backgroundColor'] ?? '#ffffff').trim();
  const backgroundColor = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(bg) ? bg : '#ffffff';

  const mimeType =
    rawFormat === 'jpg' ? 'image/jpeg' : rawFormat === 'webp' ? 'image/webp' : 'image/png';

  return {
    format: rawFormat,
    mimeType,
    extension: rawFormat,
    scale: rawScale,
    quality: rawFormat === 'png' ? 1 : rawQuality / 100,
    backgroundColor,
  };
}

export function validateSelectedPages(
  rawSelected: unknown,
  totalPages: number
): number[] {
  if (totalPages < 1) {
    throw new Error('El documento PDF no contiene páginas.');
  }
  if (rawSelected === undefined || rawSelected === null) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (!Array.isArray(rawSelected)) {
    throw new Error('La selección de páginas debe ser una lista de números de página.');
  }
  if (rawSelected.length === 0) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const valid = new Set<number>();
  for (const item of rawSelected) {
    const n = Number(item);
    if (!Number.isInteger(n) || n < 1 || n > totalPages) {
      throw new Error(`Número de página fuera de rango: "${item}" (el documento tiene ${totalPages} páginas).`);
    }
    valid.add(n);
  }
  return Array.from(valid).sort((a, b) => a - b);
}

export function verifyBinaryImageSignature(
  bytes: Uint8Array,
  expectedFormat: PdfImageFormat
): boolean {
  if (expectedFormat === 'png') {
    return (
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a
    );
  }
  if (expectedFormat === 'jpg') {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  // WebP: RIFF....WEBP
  return (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  );
}

interface PositionedLine {
  y: number;
  maxFontSize: number;
  items: { x: number; text: string }[];
}

function groupItemsIntoLines(items: readonly PdfTextItemLike[]): PositionedLine[] {
  const lines: PositionedLine[] = [];
  for (const it of items) {
    const text = it.str ?? '';
    if (!text) continue;
    const x = it.transform && Number.isFinite(it.transform[4]) ? it.transform[4] : 0;
    const y = it.transform && Number.isFinite(it.transform[5]) ? it.transform[5] : 0;
    const fontSize =
      it.height && it.height > 0
        ? it.height
        : it.transform && Number.isFinite(it.transform[0])
          ? Math.abs(it.transform[0])
          : 12;

    const tolerance = Math.max(2.5, fontSize * 0.45);
    let target = lines.find((l) => Math.abs(l.y - y) <= tolerance);
    if (!target) {
      target = { y, maxFontSize: fontSize, items: [] };
      lines.push(target);
    }
    target.maxFontSize = Math.max(target.maxFontSize, fontSize);
    target.items.push({ x, text });
  }

  // Sort top-to-bottom (higher PDF Y first), then left-to-right (lower X first)
  lines.sort((a, b) => b.y - a.y);
  for (const l of lines) {
    l.items.sort((a, b) => a.x - b.x);
  }
  return lines;
}

export function reconstructPageLines(items: readonly PdfTextItemLike[]): string {
  const lines = groupItemsIntoLines(items);
  return lines
    .map((line) =>
      line.items
        .map((i) => i.text)
        .join(' ')
        .replace(/[ \t]{2,}/g, ' ')
        .trim()
    )
    .filter((l) => l.length > 0)
    .join('\n');
}

export function extractStructuredBlocks(items: readonly PdfTextItemLike[]): readonly PdfHtmlBlock[] {
  const lines = groupItemsIntoLines(items);
  if (lines.length === 0) return [];

  const freq = new Map<number, number>();
  for (const l of lines) {
    const rounded = Math.round(l.maxFontSize * 2) / 2;
    freq.set(rounded, (freq.get(rounded) ?? 0) + 1);
  }
  const sortedByFreq = [...freq.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  const medianSize = sortedByFreq[0]?.[0] || 12;

  const blocks: PdfHtmlBlock[] = [];
  let paragraphBuf: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuf.length > 0) {
      blocks.push({ tag: 'p', text: paragraphBuf.join(' ').replace(/\s+/g, ' ').trim() });
      paragraphBuf = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineText = line.items.map((it) => it.text).join(' ').replace(/[ \t]{2,}/g, ' ').trim();
    if (!lineText) continue;

    const ratio = line.maxFontSize / Math.max(1, medianSize);
    if (ratio >= 1.55 && lineText.length <= 140) {
      flushParagraph();
      blocks.push({ tag: 'h1', text: lineText });
    } else if (ratio >= 1.25 && lineText.length <= 140) {
      flushParagraph();
      blocks.push({ tag: 'h2', text: lineText });
    } else {
      const prev = i > 0 ? lines[i - 1] : null;
      const gap = prev ? Math.abs(prev.y - line.y) : 0;
      if (prev && gap > line.maxFontSize * 1.9) {
        flushParagraph();
      }
      paragraphBuf.push(lineText);
    }
  }
  flushParagraph();
  return blocks;
}

export function renderStructuredHtmlDocument(
  title: string,
  pageBlocks: readonly { readonly page: number; readonly blocks: readonly PdfHtmlBlock[] }[]
): { bodyHtml: string; fullHtml: string; totalBlocks: number } {
  let totalBlocks = 0;
  const sections = pageBlocks.map(({ page, blocks }) => {
    totalBlocks += blocks.length;
    const inner =
      blocks.length > 0
        ? blocks.map((b) => `    <${b.tag}>${escapeHtml(b.text)}</${b.tag}>`).join('\n')
        : '    <p><em>(Página sin capa textual extraíble)</em></p>';
    return `  <section data-pdf-page="${page}">\n${inner}\n  </section>`;
  });

  const bodyHtml = sections.join('\n');
  const fullHtml = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1.25rem; line-height: 1.6; color: #0f172a; }
    section { padding-bottom: 1.5rem; margin-bottom: 1.5rem; border-bottom: 1px solid #e2e8f0; }
    h1 { font-size: 1.75rem; margin: 0 0 0.75rem; }
    h2 { font-size: 1.3rem; margin: 1.25rem 0 0.5rem; }
    p { margin: 0 0 0.75rem; }
  </style>
</head>
<body>
${bodyHtml}
</body>
</html>`;

  return { bodyHtml, fullHtml, totalBlocks };
}

export function countUnicodeWords(text: string): number {
  const matches = text.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu);
  return matches ? matches.length : 0;
}

export function computeWordStats(
  fileName: string,
  pageTexts: readonly string[]
): PdfWordCountReport {
  const pages: PdfPageWordStats[] = pageTexts.map((raw, idx) => {
    const trimmed = raw.trim();
    const words = countUnicodeWords(trimmed);
    const characters = [...trimmed].length;
    const charactersNoSpaces = [...trimmed.replace(/\s/g, '')].length;
    const lines = trimmed ? trimmed.split(/\r?\n/).length : 0;
    return {
      page: idx + 1,
      words,
      characters,
      charactersNoSpaces,
      lines,
    };
  });

  const totalWords = pages.reduce((s, p) => s + p.words, 0);
  const totalCharacters = pages.reduce((s, p) => s + p.characters, 0);
  const totalCharactersNoSpaces = pages.reduce((s, p) => s + p.charactersNoSpaces, 0);
  const totalLines = pages.reduce((s, p) => s + p.lines, 0);

  return {
    kind: 'pdf-word-count',
    fileName,
    totalPages: pageTexts.length,
    totalWords,
    totalCharacters,
    totalCharactersNoSpaces,
    totalLines,
    estimatedReadingMinutes: totalWords > 0 ? Math.max(1, Math.ceil(totalWords / 200)) : 0,
    isScannedOrEmpty: totalWords === 0,
    pages,
  };
}
