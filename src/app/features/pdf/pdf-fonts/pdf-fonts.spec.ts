import { PDFDocument, StandardFonts } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { scanPdfFontsFromBytes } from './pdf-fonts.logic';

describe('pdf-fonts logic', () => {
  it('detects BaseFont entries embedded in a PDF', async () => {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    const page = doc.addPage([400, 400]);
    page.drawText('Test', { x: 20, y: 200, size: 14, font });
    const bytes = new Uint8Array(await doc.save({ useObjectStreams: false }));

    const fonts = scanPdfFontsFromBytes(bytes);
    expect(fonts.some((f) => f.cleanName === 'Helvetica-Bold')).toBe(true);
  });
});
