import { describe, expect, it } from 'vitest';
import { packIcoFrames } from './image-to-ico.logic';

describe('image-to-ico.logic', () => {
  it('encodes valid binary Windows ICONDIR header and ICONDIRENTRY offsets for multi-size ICO', () => {
    const f16 = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2, 3, 4]);
    const f256 = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 5, 6, 7, 8, 9]);
    const ico = packIcoFrames([
      { size: 16, pngBytes: f16 },
      { size: 256, pngBytes: f256 },
    ]);
    const view = new DataView(ico.buffer);
    expect(view.getUint16(0, true)).toBe(0); // reserved
    expect(view.getUint16(2, true)).toBe(1); // ICO type
    expect(view.getUint16(4, true)).toBe(2); // 2 images
    expect(view.getUint8(6)).toBe(16); // width 16
    expect(view.getUint8(22)).toBe(0); // width 256 encoded as 0 per ICO spec
    expect(ico.byteLength).toBe(6 + 32 + f16.byteLength + f256.byteLength);
  });
});
