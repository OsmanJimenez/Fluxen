import { describe, expect, it } from 'vitest';
import { rgbaToAsciiArt } from './image-to-ascii.logic';

describe('image-to-ascii.logic', () => {
  it('maps dark pixels to dense characters and bright pixels to light characters', () => {
    // 2x1: left=black (0,0,0), right=white (255,255,255)
    const rgba = new Uint8ClampedArray([0, 0, 0, 255, 255, 255, 255, 255]);
    expect(rgbaToAsciiArt(rgba, 2, 1, 'standard', false)).toBe('@ ');
    expect(rgbaToAsciiArt(rgba, 2, 1, 'blocks', false)).toBe('█ ');
    expect(rgbaToAsciiArt(rgba, 2, 1, 'blocks', true)).toBe(' █');
  });
});
