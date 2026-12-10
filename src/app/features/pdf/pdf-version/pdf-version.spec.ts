import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { inspectPdfVersionBytes } from './pdf-version.logic';

describe('pdf-version logic', () => {
  it('parses %PDF version header and structural flags from binary PDF', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([400, 500]);
    const bytes = new Uint8Array(await doc.save());
    const rep = inspectPdfVersionBytes(bytes);
    expect(rep.version).toMatch(/^1\.\d$/);
    expect(rep.isEncrypted).toBe(false);
  });
});
