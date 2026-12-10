import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { editPdfDocument } from './pdf-editor.logic';

describe('pdf-editor logic', () => {
  it('updates metadata and inserts text stamp onto chosen page', async () => {
    const doc = await PDFDocument.create();
    doc.addPage([595, 842]);
    const file = new File([new Uint8Array(await doc.save())], 'memo.pdf');

    const { blob } = await editPdfDocument(file, { title: 'Nuevo Titulo', author: 'Fluxen', stampText: 'Revisado', stampPage: 1 });
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getTitle()).toBe('Nuevo Titulo');
    expect(loaded.getAuthor()).toBe('Fluxen');
    expect(loaded.getPage(0).node.Contents()).toBeTruthy();
  });
});
