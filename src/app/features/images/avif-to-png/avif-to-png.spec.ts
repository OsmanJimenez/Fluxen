import { describe, expect, it } from 'vitest';
import { buildAvifPngName } from './avif-to-png.logic';

describe('avif-to-png.logic', () => {
  it('maps .avif filenames to .png cleanly', () => {
    expect(buildAvifPngName('hero.avif')).toBe('hero.png');
    expect(buildAvifPngName('photo.AVIF')).toBe('photo.png');
  });
});
