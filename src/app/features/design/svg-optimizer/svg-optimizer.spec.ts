import { describe, expect, it } from 'vitest';
import { SAMPLE_DIRTY_SVG, optimizeSvg } from './svg-optimizer.logic';

describe('svg-optimizer.logic', () => {
  it('strips XML prolog, comments, metadata, editor attrs, rounds decimals, and shrinks bytes', () => {
    const res = optimizeSvg(SAMPLE_DIRTY_SVG, {
      stripComments: true,
      stripXmlProlog: true,
      stripMetadata: true,
      stripEditorAttrs: true,
      roundDecimals: true,
      decimalPlaces: 2,
      collapseWhitespace: true,
    });

    expect(res.optimized).not.toContain('<?xml');
    expect(res.optimized).not.toContain('<!--');
    expect(res.optimized).not.toContain('<metadata>');
    expect(res.optimized).not.toContain('inkscape:');
    expect(res.optimized).not.toContain('data-name=');
    expect(res.optimized).toContain('100.12');
    expect(res.optimizedBytes).toBeLessThan(res.originalBytes);
    expect(res.savedPercent).toBeGreaterThan(25);
  });

  it('rejects non-SVG input', () => {
    expect(() =>
      optimizeSvg('plain text', {
        stripComments: true,
        stripXmlProlog: true,
        stripMetadata: true,
        stripEditorAttrs: true,
        roundDecimals: false,
        decimalPlaces: 2,
        collapseWhitespace: true,
      }),
    ).toThrow();
  });
});
