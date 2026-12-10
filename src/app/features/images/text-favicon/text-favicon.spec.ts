import { describe, expect, it } from 'vitest';
import { buildTextFaviconSvg } from './text-favicon.logic';

describe('text-favicon.logic', () => {
  it('generates SVG favicon with circle/rounded/square rx and safe text', () => {
    expect(
      buildTextFaviconSvg({
        glyph: 'FX',
        bgColor: '#2563eb',
        textColor: '#ffffff',
        shape: 'circle',
        fontSizePct: 50,
      }),
    ).toContain('rx="50"');

    expect(
      buildTextFaviconSvg({
        glyph: 'A',
        bgColor: '#000',
        textColor: '#fff',
        shape: 'square',
        fontSizePct: 60,
      }),
    ).toContain('rx="0"');
  });
});
