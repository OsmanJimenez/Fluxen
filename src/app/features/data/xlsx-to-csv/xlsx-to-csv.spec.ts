import { describe, expect, it } from 'vitest';
import { createZipBlob } from '../../../infrastructure/archives/zip-builder';
import { loadXlsxSheetsForCsv, sheetToCsvString } from './xlsx-to-csv.logic';

describe('xlsx-to-csv logic', () => {
  it('reads XLSX sheets and converts selected sheet to CSV', async () => {
    const sheet = '<worksheet><sheetData><row r="1"><c r="A1" t="inlineStr"><is><t>Col1</t></is></c><c r="B1" t="inlineStr"><is><t>Col2</t></is></c></row><row r="2"><c r="A2"><v>10</v></c><c r="B2"><v>20</v></c></row></sheetData></worksheet>';
    const zip = await createZipBlob([{ name: 'xl/worksheets/sheet1.xml', blob: new Blob([sheet]) }]);
    const sheets = await loadXlsxSheetsForCsv(new File([zip], 'book.xlsx'));
    expect(sheetToCsvString(sheets[0])).toBe('Col1,Col2\n10,20');
  });
});
