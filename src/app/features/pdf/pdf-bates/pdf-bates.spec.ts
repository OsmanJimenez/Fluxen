import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { applyBatesNumbering, formatBatesLabel } from './pdf-bates.logic';

describe('pdf-bates logic', () => {
  it('formats sequential zero-padded Bates labels and stamps all pages', async () => {
    const opt = { prefix: 'CASE-', suffix: '-A', startNumber: 10, digits: 6, position: 'bottom-right' as const };
    expect(formatBatesLabel(0, opt)).toBe('CASE-000010-A');
    expect(formatBatesLabel(2, opt)).toBe('CASE-000012-A');

    const doc = await PDFDocument.create();
    doc.addPage([400, 600]);
    doc.addPage([400, 600]);
    const file = new File([new Uint8Array(await doc.save())], 'evidence.pdf');

    const res = await applyBatesNumbering(file, opt);
    expect(res.firstLabel).toBe('CASE-000010-A');
    expect(res.lastLabel).toBe('CASE-000011-A');
  });
});
