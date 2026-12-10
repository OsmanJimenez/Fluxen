import { PDFDocument, PDFEmbeddedPage, PDFPage } from '@cantoo/pdf-lib';

export interface PaperSizePt {
  readonly id: 'A4' | 'Letter' | 'A3' | 'A5' | 'Legal';
  readonly label: string;
  readonly width: number;
  readonly height: number;
}

export const PAPER_SIZES: readonly PaperSizePt[] = [
  { id: 'A4', label: 'A4 (210 × 297 mm)', width: 595.28, height: 841.89 },
  { id: 'Letter', label: 'Letter (8.5 × 11 in)', width: 612, height: 792 },
  { id: 'A3', label: 'A3 (297 × 420 mm)', width: 841.89, height: 1190.55 },
  { id: 'A5', label: 'A5 (148 × 210 mm)', width: 419.53, height: 595.28 },
  { id: 'Legal', label: 'Legal (8.5 × 14 in)', width: 612, height: 1008 },
];

export async function loadPdfLibDoc(input: File | Uint8Array | ArrayBuffer): Promise<PDFDocument> {
  const bytes =
    input instanceof Uint8Array
      ? input
      : input instanceof ArrayBuffer
        ? new Uint8Array(input)
        : new Uint8Array(await input.arrayBuffer());
  return PDFDocument.load(bytes, { ignoreEncryption: false });
}

export async function savePdfLibBlob(doc: PDFDocument): Promise<Blob> {
  const bytes = await doc.save();
  return new Blob([bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer], {
    type: 'application/pdf',
  });
}

/**
 * Safely embeds a source PDFPage into a target PDFDocument.
 * Returns null if the source page has no /Contents stream (blank page),
 * preventing pdf-lib's "Can't embed page with missing Contents" error.
 */
export async function safeEmbedPage(
  targetDoc: PDFDocument,
  sourcePage: PDFPage,
): Promise<PDFEmbeddedPage | null> {
  if (!sourcePage.node.Contents()) {
    return null;
  }
  return targetDoc.embedPage(sourcePage);
}

/**
 * Parses 1-based page selection like "1, 3-5, 8" into sorted or ordered 0-based indices.
 */
export function parsePageSelection(spec: string, totalPages: number): number[] {
  const trimmed = spec.trim();
  if (!trimmed) {
    return Array.from({ length: totalPages }, (_, i) => i);
  }
  const result: number[] = [];
  const parts = trimmed.split(',').map((p) => p.trim()).filter(Boolean);
  for (const part of parts) {
    const rangeMatch = /^(\d+)\s*-\s*(\d+)$/.exec(part);
    if (rangeMatch) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[2]);
      if (start < 1 || end < 1 || start > totalPages || end > totalPages) {
        throw new Error(`Rango "${part}" fuera de límites (1–${totalPages}).`);
      }
      const step = start <= end ? 1 : -1;
      for (let p = start; step > 0 ? p <= end : p >= end; p += step) {
        result.push(p - 1);
      }
      continue;
    }
    if (/^\d+$/.test(part)) {
      const page = Number(part);
      if (page < 1 || page > totalPages) {
        throw new Error(`Página "${page}" fuera de límites (1–${totalPages}).`);
      }
      result.push(page - 1);
      continue;
    }
    throw new Error(`Formato de página inválido: "${part}". Usa ejemplos como "1, 3-5".`);
  }
  if (result.length === 0) {
    throw new Error('La selección de páginas está vacía.');
  }
  return result;
}

/**
 * Replaces characters outside WinAnsi Latin-1 range so pdf-lib StandardFonts never throw.
 */
export function sanitizeWinAnsi(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '?');
}

export function wrapTextToLines(text: string, maxChars: number): string[] {
  const limit = Math.max(16, Math.floor(maxChars));
  const rawLines = text.replace(/\r\n?/g, '\n').split('\n');
  const out: string[] = [];

  for (const line of rawLines) {
    if (!line.trim()) {
      out.push('');
      continue;
    }
    const words = line.split(/\s+/);
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= limit) {
        current = `${current} ${word}`;
      } else {
        out.push(current);
        current = word;
      }
    }
    if (current) out.push(current);
  }
  return out;
}
