import { unparseCsvTable } from '../../../infrastructure/data/csv-helpers';
import { extractXlsxSheets, XlsxSheetData } from '../../../infrastructure/documents/ooxml-reader';

export async function loadXlsxSheetsForCsv(file: File): Promise<XlsxSheetData[]> {
  return extractXlsxSheets(file);
}

export function sheetToCsvString(sheet: XlsxSheetData): string {
  if (sheet.rows.length === 0) return '';
  return unparseCsvTable(sheet.rows[0], sheet.rows.slice(1));
}
