import { describe, expect, it } from 'vitest';
import { SAMPLE_SVG, extractSvgMeta } from './svg-tools.logic';

describe('svg-tools.logic', () => {
  it('extracts viewBox, width, height, byte size, and safe data URL', () => {
    const meta = extractSvgMeta(SAMPLE_SVG);
    expect(meta.viewBox).toBe('0 0 200 200');
    expect(meta.width).toBe('200');
    expect(meta.height).toBe('200');
    expect(meta.byteSize).toBeGreaterThan(100);
    expect(meta.dataUrl.startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
  });

  it('injects xmlns if missing and rejects non-SVG markup', () => {
    const meta = extractSvgMeta('<svg viewBox="0 0 10 10"><rect width="10" height="10"/></svg>');
    expect(decodeURIComponent(meta.dataUrl)).toContain('xmlns="http://www.w3.org/2000/svg"');
    expect(() => extractSvgMeta('<div>not svg</div>')).toThrow();
  });
});
