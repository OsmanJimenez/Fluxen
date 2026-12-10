import { describe, expect, it } from 'vitest';

if (typeof globalThis.DOMMatrix === 'undefined') {
  (globalThis as Record<string, unknown>)['DOMMatrix'] = class DOMMatrixStub {
    a = 1;
    b = 0;
    c = 0;
    d = 1;
    e = 0;
    f = 0;
  };
}

describe('pdf-images.logic', () => {
  it('expands 3-channel RGB and 1-channel grayscale PDF XObject buffers into valid RGBA', async () => {
    const { expandRawImageToRgba } = await import('./pdf-images.logic');
    const rgb = new Uint8Array([255, 0, 128, 10, 20, 30]);
    const rgba = expandRawImageToRgba(rgb, 2, 1);
    expect(Array.from(rgba)).toEqual([255, 0, 128, 255, 10, 20, 30, 255]);

    const gray = new Uint8Array([120]);
    expect(Array.from(expandRawImageToRgba(gray, 1, 1))).toEqual([120, 120, 120, 255]);
  });
});
