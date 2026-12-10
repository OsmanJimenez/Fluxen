import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { stripPdfMetadata } from './pdf-remove-metadata.logic';

describe('pdf-remove-metadata logic', () => {
  it('clears Info dictionary fields from exported PDF', async () => {
    const doc = await PDFDocument.create();
    doc.setTitle('Confidencial');
    doc.setAuthor('Ana');
    doc.setCreator('SecretApp');
    doc.addPage([400, 500]);
    const file = new File([new Uint8Array(await doc.save())], 'private.pdf');

    const { blob } = await stripPdfMetadata(file);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getTitle()).toBe('');
    expect(loaded.getAuthor()).toBe('');
    expect(loaded.getCreator()).toBe('');
  });
});
