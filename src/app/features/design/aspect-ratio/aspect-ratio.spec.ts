import { describe, expect, it } from 'vitest';
import { ASPECT_RATIO_MANIFEST } from './aspect-ratio.definition';
import {
  analyzeAspectRatio,
  scaleHeightForWidth,
  scaleWidthForHeight,
} from './aspect-ratio.logic';

describe('Feature: aspect-ratio (Design Vertical Slice)', () => {
  it('declares its manifest and simplifies standard aspect ratios accurately', () => {
    expect(ASPECT_RATIO_MANIFEST.id).toBe('aspect-ratio');
    const hd = analyzeAspectRatio(1920, 1080);
    expect(hd.ratioLabel).toBe('16:9');
    expect(hd.orientation).toBe('Paisaje (Horizontal)');
    expect(hd.cssAspectRatio).toBe('aspect-ratio: 16 / 9;');

    const sq = analyzeAspectRatio(1080, 1080);
    expect(sq.ratioLabel).toBe('1:1');
    expect(sq.orientation).toBe('Cuadrado');
  });

  it('scales locked dimensions accurately and rejects non-positive inputs', () => {
    expect(scaleHeightForWidth(1280, 16, 9)).toBe(720);
    expect(scaleWidthForHeight(1080, 4, 3)).toBe(1440);
    expect(() => analyzeAspectRatio(0, 1080)).toThrow();
    expect(() => analyzeAspectRatio(1920, -10)).toThrow();
  });
});
