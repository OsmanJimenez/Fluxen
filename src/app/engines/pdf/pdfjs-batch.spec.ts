import { describe, expect, it } from 'vitest';
import { EngineRegistryService } from '../../core/registries/engine-registry.service';
import { ToolRegistryService } from '../../core/registries/tool-registry.service';
import {
  computeWordStats,
  extractStructuredBlocks,
  reconstructPageLines,
  renderStructuredHtmlDocument,
  validatePdfRenderParams,
  validateSelectedPages,
  verifyBinaryImageSignature,
} from './pdfjs-extractors';

describe('Batch 1 — Individual Semantic Verification of all 10 PDF.js Tools', () => {
  const registry = new ToolRegistryService();
  const engines = new EngineRegistryService();

  it('routes pdf-viewer, pdf-presentation and pdf-screenshot to dedicated pdf-session archetype and rejects batch export', async () => {
    if (typeof globalThis.DOMMatrix === 'undefined') {
      (globalThis as Record<string, unknown>)['DOMMatrix'] = class DOMMatrix {};
    }
    const { PdfJsEngine } = await import('./pdfjs.engine');
    const engine = new PdfJsEngine(engines.getDescriptor('pdfjs'));

    for (const id of ['pdf-viewer', 'pdf-presentation', 'pdf-screenshot']) {
      const tool = registry.getTool(id);
      expect(tool).toBeDefined();
      expect(tool?.archetype).toBe('pdf-session');

      await expect(
        engine.execute(id, {
          files: [],
          params: {},
          signal: new AbortController().signal,
          onProgress: () => undefined,
        })
      ).rejects.toThrow(/sesión interactiva dedicada/i);
    }
  });

  it('pdf-to-png: enforces lossless PNG signature and exposes no lossy quality control', () => {
    const tool = registry.getTool('pdf-to-png')!;
    expect(tool.outputFormats).toEqual(['png']);
    expect(tool.fidelity).toBe('lossless');
    expect(tool.parameters.some((p) => p.key === 'quality')).toBe(false);
    expect(tool.parameters.some((p) => p.key === 'scale')).toBe(true);

    const cfg = validatePdfRenderParams({ scale: 2, quality: 30 }, 'png');
    expect(cfg.mimeType).toBe('image/png');
    expect(cfg.quality).toBe(1);

    const pngSig = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const jpgSig = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
    expect(verifyBinaryImageSignature(pngSig, 'png')).toBe(true);
    expect(verifyBinaryImageSignature(jpgSig, 'png')).toBe(false);
  });

  it('pdf-to-jpg: validates quality, background fill and JPEG binary signature', () => {
    const tool = registry.getTool('pdf-to-jpg')!;
    expect(tool.outputFormats).toEqual(['jpg']);
    expect(tool.parameters.some((p) => p.key === 'quality')).toBe(true);
    expect(tool.parameters.some((p) => p.key === 'backgroundColor')).toBe(true);

    const cfg = validatePdfRenderParams({ scale: 1.5, quality: 75, backgroundColor: '#f8fafc' }, 'jpg');
    expect(cfg.mimeType).toBe('image/jpeg');
    expect(cfg.quality).toBe(0.75);
    expect(cfg.backgroundColor).toBe('#f8fafc');

    expect(verifyBinaryImageSignature(new Uint8Array([0xff, 0xd8, 0xff]), 'jpg')).toBe(true);
    expect(verifyBinaryImageSignature(new Uint8Array([0x89, 0x50, 0x4e, 0x47]), 'jpg')).toBe(false);
  });

  it('pdf-to-webp: verifies authentic RIFF....WEBP binary signature and rejects disguised PNG', () => {
    const tool = registry.getTool('pdf-to-webp')!;
    expect(tool.outputFormats).toEqual(['webp']);

    const webpSig = new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]);
    const pngSig = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    expect(verifyBinaryImageSignature(webpSig, 'webp')).toBe(true);
    expect(verifyBinaryImageSignature(pngSig, 'webp')).toBe(false);
  });

  it('pdf-to-images: validates scale, quality, format and page ranges strictly', () => {
    expect(() => validatePdfRenderParams({ format: 'tiff' })).toThrow(/Formato de salida inválido/);
    expect(() => validatePdfRenderParams({ scale: Number.NaN })).toThrow(/Escala inválida/);
    expect(() => validatePdfRenderParams({ scale: 10 })).toThrow(/Escala inválida/);
    expect(() => validatePdfRenderParams({ quality: 5 })).toThrow(/Calidad inválida/);

    expect(validateSelectedPages([3, 1, 3], 5)).toEqual([1, 3]);
    expect(validateSelectedPages([], 3)).toEqual([1, 2, 3]);
    expect(() => validateSelectedPages([0], 3)).toThrow(/fuera de rango/);
    expect(() => validateSelectedPages([4], 3)).toThrow(/fuera de rango/);
  });

  it('pdf-to-text: reconstructs reading order by Y/X coordinates with line breaks and Unicode', () => {
    const items = [
      { str: 'mundo', transform: [12, 0, 0, 12, 90, 700] },
      { str: 'Hola', transform: [12, 0, 0, 12, 40, 700] },
      { str: 'Año 2026 — ñandú €', transform: [12, 0, 0, 12, 40, 680] },
    ];
    const text = reconstructPageLines(items);
    expect(text).toBe('Hola mundo\nAño 2026 — ñandú €');
  });

  it('pdf-to-html: infers semantic h1/h2 headings vs paragraphs and escapes HTML safely', () => {
    const items = [
      { str: 'Informe Anual <2026>', transform: [24, 0, 0, 24, 40, 760], height: 24 },
      { str: 'Resumen Ejecutivo', transform: [16, 0, 0, 16, 40, 720], height: 16 },
      { str: 'Primera línea del cuerpo.', transform: [11, 0, 0, 11, 40, 690], height: 11 },
      { str: 'Segunda línea del mismo párrafo.', transform: [11, 0, 0, 11, 40, 675], height: 11 },
    ];
    const blocks = extractStructuredBlocks(items);
    expect(blocks.map((b) => b.tag)).toEqual(['h1', 'h2', 'p']);
    const rendered = renderStructuredHtmlDocument('informe', [{ page: 1, blocks }]);
    expect(rendered.bodyHtml).toContain('<h1>Informe Anual &lt;2026&gt;</h1>');
    expect(rendered.bodyHtml).toContain('<h2>Resumen Ejecutivo</h2>');
    expect(rendered.bodyHtml).toContain('<p>Primera línea del cuerpo. Segunda línea del mismo párrafo.</p>');
  });

  it('pdf-word-counter: counts real Unicode words/chars excluding synthetic headers and detects scanned PDFs', () => {
    const stats = computeWordStats('ejemplo.pdf', [
      'Hola mundo\nFluxen 2026',
      'Comunicación rápida',
    ]);
    expect(stats.totalPages).toBe(2);
    expect(stats.totalWords).toBe(6);
    // Exact chars: 'Hola mundo\nFluxen 2026' (22) + 'Comunicación rápida' (19) = 41 (no '--- Página ---'!)
    expect(stats.totalCharacters).toBe(41);
    expect(stats.isScannedOrEmpty).toBe(false);
    expect(stats.pages[0].words).toBe(4);
    expect(stats.pages[1].words).toBe(2);

    const scanned = computeWordStats('escaneado.pdf', ['', '   ']);
    expect(scanned.totalWords).toBe(0);
    expect(scanned.isScannedOrEmpty).toBe(true);
  });
});
