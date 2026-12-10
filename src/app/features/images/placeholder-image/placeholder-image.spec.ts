import { describe, expect, it } from 'vitest';
import { buildPlaceholderSvg } from './placeholder-image.logic';

describe('placeholder-image.logic', () => {
  it('generates valid SVG placeholder with fallback W x H label and XML escaping', () => {
    const svg = buildPlaceholderSvg({
      width: 600,
      height: 400,
      bgColor: '#cbd5e1',
      textColor: '#0f172a',
      label: '',
      format: 'svg',
    });
    expect(svg).toContain('width="600" height="400"');
    expect(svg).toContain('600 × 400');

    const escaped = buildPlaceholderSvg({
      width: 200,
      height: 200,
      bgColor: '#000',
      textColor: '#fff',
      label: '<Hero & Card>',
      format: 'svg',
    });
    expect(escaped).toContain('&lt;Hero &amp; Card&gt;');
  });
});
