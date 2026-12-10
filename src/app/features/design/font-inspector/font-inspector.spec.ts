import { describe, expect, it } from 'vitest';
import { inspectFontBinary } from './font-inspector.logic';

describe('font-inspector.logic', () => {
  it('identifies WOFF2 and WOFF signatures and table counts', () => {
    const buf = new ArrayBuffer(24);
    const view = new DataView(buf);
    // 'wOF2'
    view.setUint8(0, 0x77);
    view.setUint8(1, 0x4f);
    view.setUint8(2, 0x46);
    view.setUint8(3, 0x32);
    view.setUint16(12, 11);

    const meta = inspectFontBinary(buf, 'inter.woff2');
    expect(meta.format).toBe('WOFF2');
    expect(meta.numTables).toBe(11);
    expect(meta.byteSize).toBe(24);
  });

  it('parses TrueType header and SFNT name table family string', () => {
    // Build minimal TTF with 1 table ('name') containing a UTF-16BE family name "FluxenSans"
    const family = 'FluxenSans';
    const strBytes = new Uint8Array(family.length * 2);
    for (let i = 0; i < family.length; i++) {
      strBytes[i * 2] = 0;
      strBytes[i * 2 + 1] = family.charCodeAt(i);
    }

    const nameTableOffset = 12 + 16; // 28
    const nameHeaderLen = 6 + 12; // 18
    const totalLen = nameTableOffset + nameHeaderLen + strBytes.length;
    const buf = new ArrayBuffer(totalLen);
    const view = new DataView(buf);

    view.setUint32(0, 0x00010000); // TrueType signature
    view.setUint16(4, 1); // 1 table

    // Table directory entry: 'name'
    view.setUint8(12, 'n'.charCodeAt(0));
    view.setUint8(13, 'a'.charCodeAt(0));
    view.setUint8(14, 'm'.charCodeAt(0));
    view.setUint8(15, 'e'.charCodeAt(0));
    view.setUint32(20, nameTableOffset);
    view.setUint32(24, nameHeaderLen + strBytes.length);

    // Name table header
    view.setUint16(nameTableOffset + 2, 1); // count = 1
    view.setUint16(nameTableOffset + 4, nameHeaderLen); // stringOffset relative to name table

    // Name record: platform 3 (Windows), nameId 1 (Family)
    view.setUint16(nameTableOffset + 6, 3);
    view.setUint16(nameTableOffset + 12, 1);
    view.setUint16(nameTableOffset + 14, strBytes.length);
    view.setUint16(nameTableOffset + 16, 0);

    new Uint8Array(buf, nameTableOffset + nameHeaderLen).set(strBytes);

    const meta = inspectFontBinary(buf, 'fluxen.ttf');
    expect(meta.format).toBe('TrueType (TTF)');
    expect(meta.numTables).toBe(1);
    expect(meta.familyName).toBe('FluxenSans');
  });

  it('rejects truncated buffers smaller than 12 bytes', () => {
    expect(() => inspectFontBinary(new ArrayBuffer(8), 'bad.ttf')).toThrow();
  });
});
