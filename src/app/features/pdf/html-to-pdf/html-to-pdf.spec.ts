import { describe, expect, it } from 'vitest';
import { buildPrintableHtmlDocument, sanitizeHtmlForPrint } from './html-to-pdf.logic';

describe('html-to-pdf logic', () => {
  it('strips scripts, iframes, and inline event handlers while preserving safe markup', () => {
    const dirty = '<h1 onclick="alert(1)">Hola</h1><script>evil()</script><iframe src="x"></iframe><p>Seguro</p>';
    const clean = sanitizeHtmlForPrint(dirty);
    expect(clean).not.toContain('<script');
    expect(clean).not.toContain('<iframe');
    expect(clean).not.toContain('onclick');
    expect(clean).toContain('<h1>Hola</h1>');
    expect(buildPrintableHtmlDocument(dirty)).toContain('<!doctype html>');
  });
});
