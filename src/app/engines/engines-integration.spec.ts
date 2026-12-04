import { PDFDocument } from '@cantoo/pdf-lib';
import { BlobWriter, TextReader, ZipWriter } from '@zip.js/zip.js';
import { describe, expect, it, vi } from 'vitest';
import { EngineDescriptor } from '../core/models/engine.model';
import { ZipJsEngine } from './archive/zip-js.engine';
import { OoxmlCsvEngine } from './data/ooxml-csv.engine';
import { PapaParseEngine } from './data/papaparse.engine';
import { OoxmlPdfEngine } from './office/ooxml-pdf.engine';
import { PdfLibEngine, parsePageRange } from './pdf/pdf-lib.engine';
import { FileInspectorEngine } from './utilities/file-inspector.engine';
import { WebCryptoEngine } from './utilities/web-crypto.engine';

const dummyDescriptor = (id: EngineDescriptor['id']): EngineDescriptor => ({
  id,
  name: id,
  version: 'test',
  license: 'MIT',
  runtime: 'js',
  requiresCrossOriginIsolation: false,
  offlineCapable: true,
  estimatedDownloadKb: 0,
  description: 'test',
});

async function createSyntheticPdf(pageCount: number, name: string): Promise<File> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pageCount; i++) {
    const page = doc.addPage([300, 400]);
    page.drawText(`Page ${i + 1}`);
  }
  const bytes = await doc.save();
  return new File([new Uint8Array(bytes)], name, { type: 'application/pdf' });
}

async function createZipFixture(entries: Record<string, string>, fileName: string, mime = 'application/zip'): Promise<File> {
  const writer = new ZipWriter(new BlobWriter(mime));
  for (const [path, content] of Object.entries(entries)) {
    await writer.add(path, new TextReader(content));
  }
  const blob = await writer.close();
  return new File([blob], fileName, { type: mime });
}

describe('Fluxen Phase 1 Engines Integration & Privacy Verification', () => {
  const signal = new AbortController().signal;
  const noop = () => undefined;

  it('merges, splits, and rotates real PDFs locally with zero network requests', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const engine = new PdfLibEngine(dummyDescriptor('pdf-lib'));
    const pdfA = await createSyntheticPdf(2, 'a.pdf');
    const pdfB = await createSyntheticPdf(1, 'b.pdf');

    const merged = await engine.execute('merge', {
      files: [pdfA, pdfB],
      params: { outputName: 'merged.pdf' },
      signal,
      onProgress: noop,
    });
    expect(merged.outputs.length).toBe(1);
    const mergedDoc = await PDFDocument.load(await merged.outputs[0].blob.arrayBuffer());
    expect(mergedDoc.getPageCount()).toBe(3);

    const mergedFile = new File([merged.outputs[0].blob], 'merged.pdf', { type: 'application/pdf' });
    const split = await engine.execute('split', {
      files: [mergedFile],
      params: { mode: 'range', pageRange: '1, 3' },
      signal,
      onProgress: noop,
    });
    const splitDoc = await PDFDocument.load(await split.outputs[0].blob.arrayBuffer());
    expect(splitDoc.getPageCount()).toBe(2);

    const rotated = await engine.execute('rotate', {
      files: [pdfB],
      params: { angle: '90', pageRange: '' },
      signal,
      onProgress: noop,
    });
    const rotDoc = await PDFDocument.load(await rotated.outputs[0].blob.arrayBuffer());
    expect(rotDoc.getPage(0).getRotation().angle).toBe(90);

    expect(parsePageRange('1-2, 4', 4)).toEqual([0, 1, 3]);
    const externalFetchCalls = fetchSpy.mock.calls.filter(([input]) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : String(input);
      return /^https?:\/\//i.test(url);
    });
    expect(externalFetchCalls).toHaveLength(0);
  });

  it('creates and extracts ZIPs safely while blocking Zip-Slip paths', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const engine = new ZipJsEngine(dummyDescriptor('zip-js'));
    const f1 = new File(['hello fluxen'], 'hello.txt', { type: 'text/plain' });
    const f2 = new File(['{"ok":true}'], 'data.json', { type: 'application/json' });

    const created = await engine.execute('create-zip', {
      files: [f1, f2],
      params: { archiveName: 'pack.zip', level: 5 },
      signal,
      onProgress: noop,
    });
    expect(created.outputs[0].fileName).toBe('pack.zip');

    const zipFile = new File([created.outputs[0].blob], 'pack.zip', { type: 'application/zip' });
    const extracted = await engine.execute('extract-zip', {
      files: [zipFile],
      params: {},
      signal,
      onProgress: noop,
    });
    expect(extracted.outputs.length).toBe(2);
    expect(await extracted.outputs[0].blob.text()).toBe('hello fluxen');

    // Malicious Zip-Slip archive test (blocked by @zip.js/zip.js + Fluxen defense-in-depth)
    const evilZip = await createZipFixture(
      { '../escape.txt': 'bad', 'safe.txt': 'good' },
      'evil.zip'
    );
    await expect(
      engine.execute('extract-zip', {
        files: [evilZip],
        params: {},
        signal,
        onProgress: noop,
      })
    ).rejects.toThrow(/Unsafe filename|Zip-Slip/i);
    const externalFetchCalls = fetchSpy.mock.calls.filter(([input]) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : String(input);
      return /^https?:\/\//i.test(url);
    });
    expect(externalFetchCalls).toHaveLength(0);
  });

  it('converts CSV <-> JSON via PapaParse', async () => {
    const engine = new PapaParseEngine(dummyDescriptor('papaparse'));
    const csvFile = new File(['name,score\nAlice,95\nBob,88\n'], 'scores.csv', { type: 'text/csv' });

    const jsonRes = await engine.execute('csv-to-json', {
      files: [csvFile],
      params: { hasHeader: true, dynamicTyping: true, pretty: false },
      signal,
      onProgress: noop,
    });
    const parsed = JSON.parse(await jsonRes.outputs[0].blob.text());
    expect(parsed).toEqual([
      { name: 'Alice', score: 95 },
      { name: 'Bob', score: 88 },
    ]);

    const jsonFile = new File([jsonRes.outputs[0].blob], 'scores.json', { type: 'application/json' });
    const csvRes = await engine.execute('json-to-csv', {
      files: [jsonFile],
      params: { delimiter: ',' },
      signal,
      onProgress: noop,
    });
    const csvOut = await csvRes.outputs[0].blob.text();
    expect(csvOut).toContain('Alice,95');
  });

  it('converts synthetic OOXML DOCX, PPTX, and XLSX to valid PDFs and CSV', async () => {
    const docxFile = await createZipFixture(
      {
        'word/document.xml':
          '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Hola Fluxen DOCX</w:t></w:r></w:p></w:body></w:document>',
      },
      'informe.docx'
    );
    const pptxFile = await createZipFixture(
      {
        'ppt/slides/slide1.xml':
          '<p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:p><a:r><a:t>Slide 1 Fluxen</a:t></a:r></a:p></p:sld>',
      },
      'deck.pptx'
    );
    const xlsxFile = await createZipFixture(
      {
        'xl/workbook.xml': '<workbook><sheets><sheet name="Ventas"/></sheets></workbook>',
        'xl/sharedStrings.xml': '<sst><si><t>Producto</t></si><si><t>Precio</t></si><si><t>Laptop</t></si></sst>',
        'xl/worksheets/sheet1.xml':
          '<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row><row r="2"><c r="A2" t="s"><v>2</v></c><c r="B2"><v>1200</v></c></row></sheetData></worksheet>',
      },
      'datos.xlsx'
    );

    const ooxmlPdf = new OoxmlPdfEngine(dummyDescriptor('ooxml-pdf'));
    const docxRes = await ooxmlPdf.execute('docx-to-pdf', { files: [docxFile], params: { fontSize: 11 }, signal, onProgress: noop });
    expect((await PDFDocument.load(await docxRes.outputs[0].blob.arrayBuffer())).getPageCount()).toBe(1);
    expect(docxRes.warnings?.length).toBeGreaterThan(0);

    const pptxRes = await ooxmlPdf.execute('pptx-to-pdf', { files: [pptxFile], params: {}, signal, onProgress: noop });
    expect((await PDFDocument.load(await pptxRes.outputs[0].blob.arrayBuffer())).getPageCount()).toBe(1);

    const xlsxPdfRes = await ooxmlPdf.execute('xlsx-to-pdf', { files: [xlsxFile], params: {}, signal, onProgress: noop });
    expect((await PDFDocument.load(await xlsxPdfRes.outputs[0].blob.arrayBuffer())).getPageCount()).toBe(1);

    const ooxmlCsv = new OoxmlCsvEngine(dummyDescriptor('ooxml-csv'));
    const csvRes = await ooxmlCsv.execute('xlsx-to-csv', {
      files: [xlsxFile],
      params: { sheetMode: 'all', delimiter: ',' },
      signal,
      onProgress: noop,
    });
    const csvText = await csvRes.outputs[0].blob.text();
    expect(csvText).toContain('Producto,Precio');
    expect(csvText).toContain('Laptop,1200');
  });

  it('computes SHA-256 hashes and inspects binary signatures locally', async () => {
    const file = new File(['abc'], 'abc.txt', { type: 'text/plain' });
    const cryptoEngine = new WebCryptoEngine(dummyDescriptor('web-crypto'));
    const expectedSha256 = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';

    const hashRes = await cryptoEngine.execute('hash', {
      files: [file],
      params: { algorithm: 'SHA-256', expectedHash: expectedSha256 },
      signal,
      onProgress: noop,
    });
    const report = hashRes.report as { entries: { digestHex: string; matchesExpected: boolean }[] };
    expect(report.entries[0].digestHex).toBe(expectedSha256);
    expect(report.entries[0].matchesExpected).toBe(true);

    const inspector = new FileInspectorEngine(dummyDescriptor('file-inspector'));
    const inspectRes = await inspector.execute('inspect', {
      files: [file],
      params: {},
      signal,
      onProgress: noop,
    });
    expect(inspectRes.outputs[0].fileName).toBe('fluxen-inspeccion.json');
  });

  it('Phase 2.1: organizes 3 PDFs by custom pagePlan (reorder, delete, rotate) accurately', async () => {
    const engine = new PdfLibEngine(dummyDescriptor('pdf-lib'));
    const pdf1 = await createSyntheticPdf(2, 'one.pdf');
    const pdf2 = await createSyntheticPdf(2, 'two.pdf');
    const pdf3 = await createSyntheticPdf(1, 'three.pdf');

    // Plan: pdf3 p0 (rotated 90°), pdf1 p1 (0°), pdf2 p0 (180°) — omitting pdf1 p0 and pdf2 p1
    const res = await engine.execute('merge', {
      files: [pdf1, pdf2, pdf3],
      params: {
        outputName: 'organizado.pdf',
        pagePlan: [
          { fileIndex: 2, sourcePageIndex: 0, rotation: 90 },
          { fileIndex: 0, sourcePageIndex: 1, rotation: 0 },
          { fileIndex: 1, sourcePageIndex: 0, rotation: 180 },
        ],
      },
      signal,
      onProgress: noop,
    });

    const outDoc = await PDFDocument.load(await res.outputs[0].blob.arrayBuffer());
    expect(outDoc.getPageCount()).toBe(3);
    expect(outDoc.getPage(0).getRotation().angle).toBe(90);
    expect(outDoc.getPage(1).getRotation().angle).toBe(0);
    expect(outDoc.getPage(2).getRotation().angle).toBe(180);
  });

  it('Phase 2.5 & 2.6: extracts selected XLSX sheet -> CSV -> JSON and extracts selective ZIP entries', async () => {
    const multiSheetXlsx = await createZipFixture(
      {
        'xl/workbook.xml': '<workbook><sheets><sheet name="Portada"/><sheet name="Resumen"/></sheets></workbook>',
        'xl/sharedStrings.xml': '<sst><si><t>Mes</t></si><si><t>Total</t></si><si><t>Enero</t></si></sst>',
        'xl/worksheets/sheet1.xml': '<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c></row></sheetData></worksheet>',
        'xl/worksheets/sheet2.xml':
          '<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row><row r="2"><c r="A2" t="s"><v>2</v></c><c r="B2"><v>450</v></c></row></sheetData></worksheet>',
      },
      'reporte.xlsx'
    );

    const ooxmlCsv = new OoxmlCsvEngine(dummyDescriptor('ooxml-csv'));
    const csvRes = await ooxmlCsv.execute('xlsx-to-csv', {
      files: [multiSheetXlsx],
      params: { sheetMode: 'selected', selectedSheetName: 'Resumen', delimiter: ',' },
      signal,
      onProgress: noop,
    });
    expect(csvRes.outputs.length).toBe(1);
    const csvFile = new File([csvRes.outputs[0].blob], csvRes.outputs[0].fileName, { type: 'text/csv' });

    const papa = new PapaParseEngine(dummyDescriptor('papaparse'));
    const jsonRes = await papa.execute('csv-to-json', {
      files: [csvFile],
      params: { hasHeader: true, dynamicTyping: true, pretty: false },
      signal,
      onProgress: noop,
    });
    expect(JSON.parse(await jsonRes.outputs[0].blob.text())).toEqual([{ Mes: 'Enero', Total: 450 }]);

    // Selective ZIP extraction
    const zipEngine = new ZipJsEngine(dummyDescriptor('zip-js'));
    const multiZip = await createZipFixture(
      { 'a.txt': 'uno', 'img/b.txt': 'dos', 'c.txt': 'tres' },
      'multi.zip'
    );
    const partial = await zipEngine.execute('extract-zip', {
      files: [multiZip],
      params: { selectedPaths: ['img/b.txt'] },
      signal,
      onProgress: noop,
    });
    expect(partial.outputs.length).toBe(1);
    expect(partial.outputs[0].fileName).toBe('b.txt');
    expect(await partial.outputs[0].blob.text()).toBe('dos');
  });
});
