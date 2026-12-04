import { PDFDocument, StandardFonts, rgb } from '@cantoo/pdf-lib';
import { BlobReader, TextWriter, ZipReader } from '@zip.js/zip.js';
import {
  EngineAdapter,
  EngineDescriptor,
  EngineExecutionContext,
  EngineOutputFile,
  EngineResult,
} from '../../core/models/engine.model';
import { replaceFileExtension } from '../../core/utilities/file-magic';
import { extractXlsxSheets } from '../data/ooxml-csv.engine';

function toWinAnsiSafe(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\t/g, '    ')
    .replace(/[^\x20-\x7E\xA0-\xFF\n]/g, ' ');
}

function wrapText(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  for (const rawLine of text.split('\n')) {
    const words = rawLine.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= maxChars) {
        current += ` ${word}`;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

async function readXmlEntriesFromZip(file: File, matcher: (name: string) => boolean): Promise<Map<string, string>> {
  const reader = new ZipReader(new BlobReader(file));
  const result = new Map<string, string>();
  try {
    const entries = await reader.getEntries();
    for (const entry of entries) {
      if (!entry.directory && matcher(entry.filename) && entry.getData) {
        const text = await entry.getData(new TextWriter());
        result.set(entry.filename, text);
      }
    }
  } finally {
    await reader.close();
  }
  return result;
}

function extractXmlTextNodes(xml: string, localTagNames: readonly string[]): string[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, 'application/xml');
  const results: string[] = [];

  for (const tag of localTagNames) {
    const elements = doc.getElementsByTagName('*');
    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      if (el.localName === tag) {
        const text = (el.textContent ?? '').trim();
        if (text) results.push(text);
      }
    }
    if (results.length > 0) break;
  }
  return results;
}

export class OoxmlPdfEngine implements EngineAdapter {
  constructor(readonly descriptor: EngineDescriptor) {}

  async execute(operationId: string, context: EngineExecutionContext): Promise<EngineResult> {
    const { files, params, signal, onProgress } = context;
    const outputs: EngineOutputFile[] = [];
    const warnings: string[] = [
      'Conversión estructural local (OpenXML → PDF): conserva texto, párrafos, diapositivas y tablas básicas. Gráficos complejos, macros y fuentes propietarias requieren LibreOffice WASM.',
    ];

    for (let i = 0; i < files.length; i++) {
      if (signal.aborted) throw new DOMException('Operación cancelada.', 'AbortError');
      const file = files[i];
      onProgress({
        mode: 'determinate',
        percent: Math.round((i / files.length) * 90),
        stage: `Convirtiendo ${file.name} (${i + 1}/${files.length})...`,
      });

      let pdfBytes: Uint8Array;
      let pageCount = 1;

      if (operationId === 'docx-to-pdf') {
        const fontSize = Number(params['fontSize'] ?? 11);
        const res = await this.convertDocxToPdf(file, fontSize);
        pdfBytes = res.bytes;
        pageCount = res.pages;
      } else if (operationId === 'pptx-to-pdf') {
        const res = await this.convertPptxToPdf(file);
        pdfBytes = res.bytes;
        pageCount = res.pages;
      } else if (operationId === 'xlsx-to-pdf') {
        const res = await this.convertXlsxToPdf(file);
        pdfBytes = res.bytes;
        pageCount = res.pages;
      } else {
        throw new Error(`Operación Office no soportada: ${operationId}`);
      }

      outputs.push({
        blob: new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }),
        fileName: replaceFileExtension(file.name, 'pdf'),
        mimeType: 'application/pdf',
        metadata: { pages: pageCount, fidelity: 'structural' },
      });
    }

    onProgress({ mode: 'determinate', percent: 100, stage: 'Conversión estructural completada' });

    return {
      outputs,
      warnings,
      summary: {
        'Documentos convertidos': outputs.length,
        'Fidelidad': 'Estructural local (OpenXML)',
      },
    };
  }

  private async convertDocxToPdf(file: File, fontSize: number): Promise<{ bytes: Uint8Array; pages: number }> {
    const entries = await readXmlEntriesFromZip(file, (n) => n === 'word/document.xml');
    const docXml = entries.get('word/document.xml');
    if (!docXml) {
      throw new Error(`El archivo "${file.name}" no contiene word/document.xml válido.`);
    }

    const paragraphs = extractXmlTextNodes(docXml, ['p']);
    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

    const PAGE_W = 595.28;
    const PAGE_H = 841.89;
    const MARGIN = 48;
    const lineHeight = fontSize * 1.45;
    const maxChars = Math.max(45, Math.floor((PAGE_W - MARGIN * 2) / (fontSize * 0.54)));

    let page = pdf.addPage([PAGE_W, PAGE_H]);
    let y = PAGE_H - MARGIN;

    page.drawText(toWinAnsiSafe(file.name), {
      x: MARGIN,
      y,
      size: fontSize + 3,
      font: bold,
      color: rgb(0.15, 0.2, 0.35),
    });
    y -= lineHeight * 1.6;

    const lines = paragraphs.length > 0 ? paragraphs : ['(Documento sin texto extraíble)'];
    for (const para of lines) {
      const wrapped = wrapText(toWinAnsiSafe(para), maxChars);
      for (const line of wrapped) {
        if (y < MARGIN + lineHeight) {
          page = pdf.addPage([PAGE_W, PAGE_H]);
          y = PAGE_H - MARGIN;
        }
        if (line) {
          page.drawText(line, { x: MARGIN, y, size: fontSize, font, color: rgb(0.1, 0.12, 0.16) });
        }
        y -= lineHeight;
      }
      y -= lineHeight * 0.45;
    }

    return { bytes: await pdf.save(), pages: pdf.getPageCount() };
  }

  private async convertPptxToPdf(file: File): Promise<{ bytes: Uint8Array; pages: number }> {
    const entries = await readXmlEntriesFromZip(file, (n) => /^ppt\/slides\/slide\d+\.xml$/i.test(n));
    const slideNames = Array.from(entries.keys()).sort((a, b) => {
      const numA = Number.parseInt(a.match(/slide(\d+)/i)?.[1] ?? '0', 10);
      const numB = Number.parseInt(b.match(/slide(\d+)/i)?.[1] ?? '0', 10);
      return numA - numB;
    });

    if (slideNames.length === 0) {
      throw new Error(`No se encontraron diapositivas OpenXML válidas en "${file.name}".`);
    }

    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
    const SLIDE_W = 720;
    const SLIDE_H = 405;
    const MARGIN = 40;

    for (let idx = 0; idx < slideNames.length; idx++) {
      const xml = entries.get(slideNames[idx]) ?? '';
      const texts = extractXmlTextNodes(xml, ['p']);
      const page = pdf.addPage([SLIDE_W, SLIDE_H]);

      page.drawRectangle({
        x: 0,
        y: SLIDE_H - 44,
        width: SLIDE_W,
        height: 44,
        color: rgb(0.95, 0.96, 0.99),
      });
      page.drawText(`Diapositiva ${idx + 1} / ${slideNames.length}`, {
        x: MARGIN,
        y: SLIDE_H - 28,
        size: 11,
        font: bold,
        color: rgb(0.31, 0.27, 0.89),
      });

      let y = SLIDE_H - 78;
      const items = texts.length > 0 ? texts : ['(Diapositiva sin texto extraíble)'];
      for (let t = 0; t < items.length; t++) {
        const isHeading = t === 0;
        const size = isHeading ? 16 : 12;
        const wrapped = wrapText(toWinAnsiSafe(items[t]), isHeading ? 62 : 82);
        for (const line of wrapped) {
          if (y < MARGIN) break;
          page.drawText(line, {
            x: MARGIN,
            y,
            size,
            font: isHeading ? bold : font,
            color: rgb(0.1, 0.12, 0.18),
          });
          y -= size * 1.45;
        }
        y -= 6;
      }
    }

    return { bytes: await pdf.save(), pages: pdf.getPageCount() };
  }

  private async convertXlsxToPdf(file: File): Promise<{ bytes: Uint8Array; pages: number }> {
    const sheets = await extractXlsxSheets(file);
    if (sheets.length === 0) {
      throw new Error(`No se encontraron hojas válidas en "${file.name}".`);
    }

    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Courier);
    const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
    const PAGE_W = 841.89; // A4 landscape
    const PAGE_H = 595.28;
    const MARGIN = 36;
    const rowHeight = 15;

    for (const sheet of sheets) {
      let page = pdf.addPage([PAGE_W, PAGE_H]);
      let y = PAGE_H - MARGIN;

      page.drawText(toWinAnsiSafe(`Hoja: ${sheet.name}`), {
        x: MARGIN,
        y,
        size: 13,
        font: bold,
        color: rgb(0.18, 0.24, 0.42),
      });
      y -= 24;

      for (const row of sheet.rows) {
        if (y < MARGIN + rowHeight) {
          page = pdf.addPage([PAGE_W, PAGE_H]);
          y = PAGE_H - MARGIN;
        }
        const line = toWinAnsiSafe(row.map((cell) => cell.slice(0, 24)).join(' | ')).slice(0, 125);
        page.drawText(line, {
          x: MARGIN,
          y,
          size: 8.5,
          font,
          color: rgb(0.12, 0.14, 0.18),
        });
        y -= rowHeight;
      }
    }

    return { bytes: await pdf.save(), pages: pdf.getPageCount() };
  }
}

