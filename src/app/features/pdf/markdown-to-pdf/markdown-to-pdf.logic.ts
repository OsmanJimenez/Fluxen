import { PDFDocument, StandardFonts } from '@cantoo/pdf-lib';
import {
  PAPER_SIZES,
  sanitizeWinAnsi,
  savePdfLibBlob,
  wrapTextToLines,
} from '../../../infrastructure/pdf/pdf-lib-helpers';

function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function renderMarkdownToHtml(md: string): string {
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const html: string[] = [];
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) continue;
    const inline = (s: string) =>
      escapeHtml(s)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code>$1</code>');

    if (line.startsWith('### ')) html.push(`<h3>${inline(line.slice(4))}</h3>`);
    else if (line.startsWith('## ')) html.push(`<h2>${inline(line.slice(3))}</h2>`);
    else if (line.startsWith('# ')) html.push(`<h1>${inline(line.slice(2))}</h1>`);
    else if (/^[-*]\s+/.test(line)) html.push(`<p>&bull; ${inline(line.replace(/^[-*]\s+/, ''))}</p>`);
    else html.push(`<p>${inline(line)}</p>`);
  }
  return html.join('\n');
}

export async function convertMarkdownToPdf(md: string): Promise<{ blob: Blob; pageCount: number }> {
  const trimmed = md.trim();
  if (!trimmed) throw new Error('Escribe contenido Markdown antes de exportar.');

  const doc = await PDFDocument.create();
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const a4 = PAPER_SIZES[0];
  const margin = 52;
  let page = doc.addPage([a4.width, a4.height]);
  let y = a4.height - margin;

  for (const rawLine of trimmed.replace(/\r\n?/g, '\n').split('\n')) {
    const line = rawLine.trim();
    if (!line) { y -= 10; continue; }

    let size = 11;
    let font = regular;
    let text = line;
    if (line.startsWith('# ')) { size = 18; font = bold; text = line.slice(2); }
    else if (line.startsWith('## ')) { size = 15; font = bold; text = line.slice(3); }
    else if (line.startsWith('### ')) { size = 13; font = bold; text = line.slice(4); }
    else if (/^[-*]\s+/.test(line)) { text = '- ' + line.replace(/^[-*]\s+/, ''); }

    text = sanitizeWinAnsi(text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1').replace(/`([^`]+)`/g, '$1'));
    const maxChars = Math.max(30, Math.floor((a4.width - margin * 2) / (size * 0.56)));
    const lh = Math.round(size * 1.45);
    for (const wrapped of wrapTextToLines(text, maxChars)) {
      if (y < margin + lh) {
        page = doc.addPage([a4.width, a4.height]);
        y = a4.height - margin;
      }
      page.drawText(wrapped, { x: margin, y, size, font });
      y -= lh;
    }
    if (size >= 13) y -= 4;
  }

  return { blob: await savePdfLibBlob(doc), pageCount: doc.getPageCount() };
}
