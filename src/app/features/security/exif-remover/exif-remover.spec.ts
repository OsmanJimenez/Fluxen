import { describe, expect, it } from 'vitest';
import { buildSanitizedFileName, resolveSanitizedFormat } from './exif-remover.logic';

describe('exif-remover logic', () => {
  it('infers safe output format from MIME type', () => {
    expect(resolveSanitizedFormat(new File([''], 'a.jpg', { type: 'image/jpeg' }))).toBe('jpg');
    expect(resolveSanitizedFormat(new File([''], 'b.webp', { type: 'image/webp' }))).toBe('webp');
    expect(resolveSanitizedFormat(new File([''], 'c.png', { type: 'image/png' }))).toBe('png');
  });

  it('builds sanitized file name with -no-exif suffix and proper extension', () => {
    expect(buildSanitizedFileName('vacation.jpeg', 'jpg')).toBe('vacation-no-exif.jpg');
    expect(buildSanitizedFileName('capture.png', 'png')).toBe('capture-no-exif.png');
  });
});
