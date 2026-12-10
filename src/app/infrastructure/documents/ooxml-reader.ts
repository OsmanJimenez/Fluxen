import { extractZipEntryBlob, listZipEntries } from '../archives/zip-reader';

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

export async function extractDocxParagraphs(file: File): Promise<string[]> {
  const blob = await extractZipEntryBlob(file, 'word/document.xml');
  const xml = await blob.text();
  const paragraphs: string[] = [];
  const pMatches = xml.match(/<w:p[\s>][\s\S]*?<\/w:p>/g) ?? [];
  for (const pXml of pMatches) {
    const runs = Array.from(pXml.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)).map((m) =>
      decodeXmlEntities(m[1]),
    );
    const text = runs.join('').trim();
    if (text) paragraphs.push(text);
  }
  return paragraphs;
}

export interface XlsxSheetData {
  readonly name: string;
  readonly rows: readonly (readonly string[])[];
}

export async function extractXlsxSheets(file: File): Promise<XlsxSheetData[]> {
  const entries = await listZipEntries(file);
  const sharedStrings: string[] = [];

  if (entries.some((e) => e.filename === 'xl/sharedStrings.xml')) {
    const ssBlob = await extractZipEntryBlob(file, 'xl/sharedStrings.xml');
    const ssXml = await ssBlob.text();
    const siMatches = ssXml.match(/<si[\s>][\s\S]*?<\/si>/g) ?? [];
    for (const si of siMatches) {
      const parts = Array.from(si.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)).map((m) =>
        decodeXmlEntities(m[1]),
      );
      sharedStrings.push(parts.join(''));
    }
  }

  const sheetFiles = entries
    .filter((e) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(e.filename))
    .sort((a, b) => a.filename.localeCompare(b.filename, undefined, { numeric: true }));

  if (sheetFiles.length === 0) {
    throw new Error('No se encontraron hojas válidas dentro del archivo XLSX.');
  }

  const sheets: XlsxSheetData[] = [];
  for (let i = 0; i < sheetFiles.length; i++) {
    const sheetBlob = await extractZipEntryBlob(file, sheetFiles[i].filename);
    const sheetXml = await sheetBlob.text();
    const rowMatches = sheetXml.match(/<row[\s>][\s\S]*?<\/row>/g) ?? [];
    const rows: string[][] = [];

    for (const rowXml of rowMatches) {
      const cellMatches = rowXml.match(/<c[\s>][\s\S]*?<\/c>/g) ?? [];
      const rowValues: string[] = [];
      for (const cellXml of cellMatches) {
        const isShared = /\bt="s"/.test(cellXml);
        const isInline = /\bt="inlineStr"/.test(cellXml);
        if (isInline) {
          const tMatch = /<t[^>]*>([\s\S]*?)<\/t>/.exec(cellXml);
          rowValues.push(tMatch ? decodeXmlEntities(tMatch[1]) : '');
        } else {
          const vMatch = /<v[^>]*>([\s\S]*?)<\/v>/.exec(cellXml);
          const rawVal = vMatch ? decodeXmlEntities(vMatch[1]) : '';
          if (isShared && /^\d+$/.test(rawVal)) {
            rowValues.push(sharedStrings[Number(rawVal)] ?? '');
          } else {
            rowValues.push(rawVal);
          }
        }
      }
      if (rowValues.some((v) => v.trim() !== '')) {
        rows.push(rowValues);
      }
    }
    sheets.push({ name: `Hoja ${i + 1}`, rows });
  }
  return sheets;
}

export interface PptxSlideData {
  readonly index: number;
  readonly title: string;
  readonly bullets: readonly string[];
}

export async function extractPptxSlides(file: File): Promise<PptxSlideData[]> {
  const entries = await listZipEntries(file);
  const slideFiles = entries
    .filter((e) => /^ppt\/slides\/slide\d+\.xml$/i.test(e.filename))
    .sort((a, b) => a.filename.localeCompare(b.filename, undefined, { numeric: true }));

  if (slideFiles.length === 0) {
    throw new Error('No se encontraron diapositivas dentro del archivo PPTX.');
  }

  const slides: PptxSlideData[] = [];
  for (let i = 0; i < slideFiles.length; i++) {
    const slideBlob = await extractZipEntryBlob(file, slideFiles[i].filename);
    const xml = await slideBlob.text();
    const paragraphs = xml.match(/<a:p[\s>][\s\S]*?<\/a:p>/g) ?? [];
    const lines: string[] = [];
    for (const p of paragraphs) {
      const runs = Array.from(p.matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)).map((m) =>
        decodeXmlEntities(m[1]),
      );
      const line = runs.join('').trim();
      if (line) lines.push(line);
    }
    slides.push({
      index: i + 1,
      title: lines[0] ?? `Diapositiva ${i + 1}`,
      bullets: lines.slice(1),
    });
  }
  return slides;
}
