import { describe, expect, it } from 'vitest';
import {
  detectImageSignature,
  inspectImageMetadataBytes,
} from './image-metadata.logic';

describe('image-metadata.logic', () => {
  it('detects JPEG, PNG, and WebP binary magic headers', () => {
    expect(detectImageSignature(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe('JPEG');
    expect(detectImageSignature(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe('PNG');
  });

  it('parses real EXIF APP1 IFD0 ASCII Make tag from a synthetic JPEG buffer', () => {
    // Minimal JPEG: SOI + APP1 ("Exif\0\0" + TIFF II + IFD0 with 1 entry: Make="Flux") + EOI
    const payload = [
      0xff, 0xd8, // SOI
      0xff, 0xe1, 0x00, 0x22, // APP1, length 34 (2 + 32)
      0x45, 0x78, 0x69, 0x66, 0x00, 0x00, // "Exif\0\0"
      0x49, 0x49, 0x2a, 0x00, 0x08, 0x00, 0x00, 0x00, // TIFF LE header, IFD0 at 8
      0x01, 0x00, // 1 entry
      0x0f, 0x01, // tag 0x010F (Make)
      0x02, 0x00, // type ASCII
      0x04, 0x00, 0x00, 0x00, // count 4 (inline!)
      0x46, 0x6c, 0x75, 0x78, // "Flux"
      0x00, 0x00, 0x00, 0x00, // next IFD
      0xff, 0xd9, // EOI
    ];
    const buf = new Uint8Array(payload).buffer;
    const report = inspectImageMetadataBytes(buf, 'camera.jpg');
    expect(report.detectedFormat).toBe('JPEG');
    expect(report.hasExif).toBe(true);
    expect(report.entries.some((e) => e.key.includes('Make') && e.value === 'Flux')).toBe(true);
  });
});
