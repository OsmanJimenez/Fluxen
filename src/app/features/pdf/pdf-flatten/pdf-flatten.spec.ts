import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { flattenPdfFormFields } from './pdf-flatten.logic';

describe('pdf-flatten logic', () => {
  it('flattens AcroForm fields so the exported PDF has 0 editable form fields remaining', async () => {
    const doc = await PDFDocument.create();
    const page = doc.addPage([400, 400]);
    const form = doc.getForm();
    const field = form.createTextField('applicant.name');
    field.setText('Fluxen User');
    field.addToPage(page, { x: 40, y: 300, width: 200, height: 24 });
    const file = new File([new Uint8Array(await doc.save())], 'form.pdf');

    const { blob, flattenedFieldCount } = await flattenPdfFormFields(file);
    expect(flattenedFieldCount).toBe(1);
    const loaded = await PDFDocument.load(new Uint8Array(await blob.arrayBuffer()));
    expect(loaded.getForm().getFields()).toHaveLength(0);
  });
});
