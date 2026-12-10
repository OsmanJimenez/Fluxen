import { describe, expect, it } from 'vitest';
import { extractDominantColorsFromRgba } from './color-extractor.logic';

describe('color-extractor.logic', () => {
  it('extracts dominant colors sorted by pixel frequency and ignores transparent pixels', () => {
    // 3 red pixels, 2 blue pixels, 1 transparent green pixel
    const rgba = new Uint8ClampedArray([
      255, 0, 0, 255,
      255, 0, 0, 255,
      255, 0, 0, 255,
      0, 0, 255, 255,
      0, 0, 255, 255,
      0, 255, 0, 0,
    ]);
    const colors = extractDominantColorsFromRgba(rgba, 5);
    expect(colors).toHaveLength(2);
    expect(colors[0].hex).toBe('#ff0000');
    expect(colors[0].percentage).toBe(60);
    expect(colors[1].hex).toBe('#0000ff');
    expect(colors[1].percentage).toBe(40);
  });
});
