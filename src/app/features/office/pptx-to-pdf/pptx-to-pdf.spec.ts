import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { createZipBlob } from '../../../infrastructure/archives/zip-builder';
import { convertPptxToPdf } from './pptx-to-pdf.logic';

describe('pptx-to-pdf logic', () => {
  it('extracts ordered slides from PPTX XML and generates 16:9 PDF pages', async () => {
    const s1 = '<p:sld><a:p><a:r><a:t>Portada</a:t></a:r></a:p><a:p><a:r><a:t>Subtitulo</a:t></a:r></a:p></p:sld>';
    const s2 = '<p:sld><a:p><a:r><a:t>Conclusiones</a:t></a:r></a:p><a:p><a:r><a:t>Punto 1</a:t></a:r></a:p></p:sld>';
    const zip = await createZipBlob([
      { name: 'ppt/slides/slide2.xml', blob: new Blob([s2], { type: 'application/xml' }) },
      { name: 'ppt/slides/slide1.xml', blob: new Blob([s1], { type: 'application/xml' }) },
    ]);
    const file = new File([zip], 'deck.pptx');

    const res = await convertPptxToPdf(file);
    expect(res.slides.map((s) => s.title)).toEqual(['Portada', 'Conclusiones']);

    const loaded = await PDFDocument.load(new Uint8Array(await res.pdfBlob.arrayBuffer()));
    expect(loaded.getPageCount()).toBe(2);
    expect(loaded.getPage(0).getWidth()).toBe(960);
    expect(loaded.getPage(0).getHeight()).toBe(540);
  });
});
