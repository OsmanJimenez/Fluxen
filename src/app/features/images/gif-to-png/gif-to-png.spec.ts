import { describe, expect, it } from 'vitest';
import { buildGifPngName } from './gif-to-png.logic';

describe('gif-to-png.logic', () => {
  it('maps .gif filenames to .png', () => {
    expect(buildGifPngName('sticker.gif')).toBe('sticker.png');
  });
});
