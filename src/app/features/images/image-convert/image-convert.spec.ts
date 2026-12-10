import { describe, expect, it } from 'vitest';
import { buildConvertedFileName } from './image-convert.logic';

describe('image-convert.logic', () => {
  it('replaces source image extensions with target format extension', () => {
    expect(buildConvertedFileName('photo.png', 'webp')).toBe('photo.webp');
    expect(buildConvertedFileName('banner.jpeg', 'jpg')).toBe('banner.jpg');
    expect(buildConvertedFileName('icon', 'png')).toBe('icon.png');
  });
});
