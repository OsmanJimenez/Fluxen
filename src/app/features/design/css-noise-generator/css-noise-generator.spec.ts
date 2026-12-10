import { describe, expect, it } from 'vitest';
import { buildNoiseOutput, buildNoiseSvg } from './css-noise-generator.logic';

describe('css-noise-generator.logic', () => {
  it('builds a valid feTurbulence SVG with configured frequency, octaves, and stitch mode', () => {
    const svg = buildNoiseSvg({
      type: 'fractalNoise',
      baseFrequency: 0.75,
      numOctaves: 4,
      opacity: 0.25,
      tileSizePx: 180,
      backgroundHex: '#0f172a',
      stitchTiles: true,
    });
    expect(svg).toContain('type="fractalNoise"');
    expect(svg).toContain('baseFrequency="0.75"');
    expect(svg).toContain('numOctaves="4"');
    expect(svg).toContain('stitchTiles="stitch"');
  });

  it('produces an encoded data:image/svg+xml CSS background rule', () => {
    const out = buildNoiseOutput({
      type: 'turbulence',
      baseFrequency: 1.2,
      numOctaves: 2,
      opacity: 0.4,
      tileSizePx: 200,
      backgroundHex: '#1e293b',
      stitchTiles: false,
    });
    expect(out.dataUrl.startsWith('data:image/svg+xml,')).toBe(true);
    expect(out.cssCode).toContain('background-color: #1e293b;');
    expect(out.cssCode).toContain('background-size: 200px 200px;');
  });
});
