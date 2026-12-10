import { describe, expect, it } from 'vitest';
import {
  DEFAULT_RASTER_SVG,
  ensureSvgXmlns,
  parseSvgIntrinsicSize,
} from './svg-to-png.logic';

describe('svg-to-png.logic', () => {
  it('parses intrinsic width/height from attributes or viewBox fallback', () => {
    expect(parseSvgIntrinsicSize(DEFAULT_RASTER_SVG)).toEqual({ width: 256, height: 256 });
    expect(parseSvgIntrinsicSize('<svg viewBox="0 0 120 80"></svg>')).toEqual({
      width: 120,
      height: 80,
    });
    expect(() => parseSvgIntrinsicSize('<div>bad</div>')).toThrow();
  });

  it('adds xmlns if missing so browser Image element decodes the SVG', () => {
    expect(ensureSvgXmlns('<svg viewBox="0 0 10 10"></svg>')).toContain(
      'xmlns="http://www.w3.org/2000/svg"',
    );
  });
});
