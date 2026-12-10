import { describe, expect, it } from 'vitest';
import { flipRgbaBuffer } from './image-flip.logic';

describe('image-flip.logic', () => {
  it('mirrors pixels horizontally and vertically on a 2x2 RGBA pattern', () => {
    // TL=Red, TR=Green, BL=Blue, BR=White
    const src = new Uint8ClampedArray([
      255, 0, 0, 255, 0, 255, 0, 255,
      0, 0, 255, 255, 255, 255, 255, 255,
    ]);

    const h = flipRgbaBuffer(src, 2, 2, { horizontal: true, vertical: false });
    // TL should now be Green (0,255,0), TR should be Red (255,0,0)
    expect(Array.from(h.slice(0, 4))).toEqual([0, 255, 0, 255]);
    expect(Array.from(h.slice(4, 8))).toEqual([255, 0, 0, 255]);

    const v = flipRgbaBuffer(src, 2, 2, { horizontal: false, vertical: true });
    // TL should now be Blue (0,0,255)
    expect(Array.from(v.slice(0, 4))).toEqual([0, 0, 255, 255]);

    const both = flipRgbaBuffer(src, 2, 2, { horizontal: true, vertical: true });
    // TL should now be White (255,255,255)
    expect(Array.from(both.slice(0, 4))).toEqual([255, 255, 255, 255]);
  });
});
