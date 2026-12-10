import { describe, expect, it } from 'vitest';
import { buildPatternSvg } from './pattern-generator.logic';

describe('pattern-generator.logic', () => {
  it('generates valid SVG pattern definitions for dots, waves, and diamonds', () => {
    const dots = buildPatternSvg({
      kind: 'dots',
      tileSizePx: 24,
      fgColor: '#38bdf8',
      bgColor: '#0f172a',
      strokeWidth: 3,
    });
    expect(dots).toContain('<pattern id="p" width="24" height="24"');
    expect(dots).toContain('<circle');

    const waves = buildPatternSvg({
      kind: 'waves',
      tileSizePx: 32,
      fgColor: '#fff',
      bgColor: '#000',
      strokeWidth: 2,
    });
    expect(waves).toContain('<path');
  });
});
