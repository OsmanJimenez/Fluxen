import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { createZipBlob } from '../../../infrastructure/archives/zip-builder';
import { convertDocxToPdf } from './word-to-pdf.logic';

describe('word-to-pdf logic', () => {
  it('extracts paragraphs from DOCX XML and builds a valid paginated PDF', async () => {
    const docXml =
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Hola Fluxen DOCX</w:t></w:r></w:p><w:p><w:r><w:t>Segundo parrafo.</w:t></w:r></w:p></w:body></w:document>';
    const zip = await createZipBlob([
      { name: 'word/document.xml', blob: new Blob([docXml], { type: 'application/xml' }) },
    ]);
    const file = new File([zip], 'reporte.docx', {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });

    const res = await convertDocxToPdf(file);
    expect(res.paragraphs).toEqual(['Hola Fluxen DOCX', 'Segundo parrafo.']);
    expect(res.outputName).toBe('reporte.pdf');

    const loaded = await PDFDocument.load(new Uint8Array(await res.pdfBlob.arrayBuffer()));
    expect(loaded.getPageCount()).toBe(1);
  });
});
