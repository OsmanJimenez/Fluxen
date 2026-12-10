import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { createZipBlob } from '../../../infrastructure/archives/zip-builder';
import { convertXlsxToPdf } from './excel-to-pdf.logic';

describe('excel-to-pdf logic', () => {
  it('reads shared strings and worksheet cells from XLSX and generates landscape PDF', async () => {
    const shared = '<sst><si><t>Producto</t></si><si><t>Precio</t></si></sst>';
    const sheet =
      '<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row><row r="2"><c r="A2" t="inlineStr"><is><t>Teclado</t></is></c><c r="B2"><v>95</v></c></row></sheetData></worksheet>';
    const zip = await createZipBlob([
      { name: 'xl/sharedStrings.xml', blob: new Blob([shared], { type: 'application/xml' }) },
      { name: 'xl/worksheets/sheet1.xml', blob: new Blob([sheet], { type: 'application/xml' }) },
    ]);
    const file = new File([zip], 'ventas.xlsx');

    const res = await convertXlsxToPdf(file);
    expect(res.sheets).toHaveLength(1);
    expect(res.sheets[0].rows[0]).toEqual(['Producto', 'Precio']);
    expect(res.sheets[0].rows[1]).toEqual(['Teclado', '95']);

    const loaded = await PDFDocument.load(new Uint8Array(await res.pdfBlob.arrayBuffer()));
    expect(loaded.getPageCount()).toBe(1);
    expect(loaded.getPage(0).getWidth()).toBeGreaterThan(loaded.getPage(0).getHeight());
  });
});
