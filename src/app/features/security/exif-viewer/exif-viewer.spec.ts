import { describe, expect, it } from 'vitest';
import { inspectExifArrayBuffer } from './exif-viewer.logic';

function buildMinimalJpegWithExifMake(make: string, includeGps: boolean): ArrayBuffer {
  const encoder = new TextEncoder();
  const makeBytes = encoder.encode(`${make}\0`);
  const entryCount = includeGps ? 2 : 1;
  const ifdSize = 2 + entryCount * 12 + 4;
  const tiffLen = 8 + ifdSize + makeBytes.length;
  const app1PayloadLen = 6 + tiffLen; // "Exif\0\0" + TIFF
  const totalLen = 2 + 2 + 2 + app1PayloadLen + 2; // SOI + APP1 + EOI
  const buf = new Uint8Array(totalLen);
  const view = new DataView(buf.buffer);

  buf[0] = 0xff;
  buf[1] = 0xd8; // SOI
  buf[2] = 0xff;
  buf[3] = 0xe1; // APP1
  view.setUint16(4, app1PayloadLen + 2, false);
  buf.set([0x45, 0x78, 0x69, 0x66, 0x00, 0x00], 6);

  const tiffStart = 12;
  buf[tiffStart] = 0x49;
  buf[tiffStart + 1] = 0x49; // II little-endian
  view.setUint16(tiffStart + 2, 42, true);
  view.setUint32(tiffStart + 4, 8, true); // IFD0 offset

  const ifdStart = tiffStart + 8;
  view.setUint16(ifdStart, entryCount, true);

  // Entry 0: Make (0x010f) ASCII
  const makeOffset = 8 + ifdSize;
  view.setUint16(ifdStart + 2, 0x010f, true);
  view.setUint16(ifdStart + 4, 2, true);
  view.setUint32(ifdStart + 6, makeBytes.length, true);
  view.setUint32(ifdStart + 10, makeOffset, true);

  if (includeGps) {
    const pos = ifdStart + 2 + 12;
    view.setUint16(pos, 0x8825, true); // GPSInfoIFDPointer
    view.setUint16(pos + 2, 4, true);
    view.setUint32(pos + 4, 1, true);
    view.setUint32(pos + 8, 0, true);
  }

  buf.set(makeBytes, tiffStart + makeOffset);
  buf[totalLen - 2] = 0xff;
  buf[totalLen - 1] = 0xd9; // EOI
  return buf.buffer;
}

describe('exif-viewer logic', () => {
  it('parses JPEG EXIF Make tag and flags GPS pointer as high privacy risk', () => {
    const buf = buildMinimalJpegWithExifMake('CanonTestCam', true);
    const res = inspectExifArrayBuffer(buf, 'photo.jpg');

    expect(res.report.detectedFormat).toBe('JPEG');
    expect(res.report.hasExif).toBe(true);
    expect(res.report.hasGps).toBe(true);
    expect(res.privacyLevel).toBe('Alerta GPS');
    expect(res.report.entries.some((e) => e.value === 'CanonTestCam')).toBe(true);
  });

  it('marks clean binary without EXIF as Limpio', () => {
    const clean = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).buffer;
    const res = inspectExifArrayBuffer(clean, 'clean.png');

    expect(res.report.detectedFormat).toBe('PNG');
    expect(res.report.hasExif).toBe(false);
    expect(res.privacyLevel).toBe('Limpio');
  });
});
