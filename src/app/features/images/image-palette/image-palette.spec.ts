import { describe, expect, it } from 'vitest';
import {
  extractPaletteFromRgba,
  formatImagePalette,
} from './image-palette.logic';

describe('image-palette.logic', () => {
  it('assigns semantic roles and formats CSS, Tailwind, and JSON outputs', () => {
    const rgba = new Uint8ClampedArray([
      16, 185, 129, 255,
      16, 185, 129, 255,
      37, 99, 235, 255,
    ]);
    const tokens = extractPaletteFromRgba(rgba, 4);
    expect(tokens).toHaveLength(2);
    expect(tokens[0].role).toBe('primary');
    expect(tokens[1].role).toBe('secondary');

    expect(formatImagePalette(tokens, 'css')).toContain('--img-primary:');
    expect(formatImagePalette(tokens, 'tailwind')).toContain("'primary':");
    const parsed = JSON.parse(formatImagePalette(tokens, 'json'));
    expect(Object.keys(parsed)).toEqual(['primary', 'secondary']);
  });
});
