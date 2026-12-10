import { describe, expect, it } from 'vitest';
import { buildBmpPngName } from './bmp-to-png.logic';

describe('bmp-to-png.logic', () => {
  it('replaces .bmp extension with .png', () => {
    expect(buildBmpPngName('scan01.bmp')).toBe('scan01.png');
  });
});
