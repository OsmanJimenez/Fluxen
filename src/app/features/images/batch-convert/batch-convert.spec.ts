import { describe, expect, it } from 'vitest';
import { resolveBatchConvertName } from './batch-convert.logic';

describe('batch-convert.logic', () => {
  it('maps any source filename to the unified target extension', () => {
    expect(resolveBatchConvertName('img_01.avif', 'png')).toBe('img_01.png');
    expect(resolveBatchConvertName('img_02.bmp', 'webp')).toBe('img_02.webp');
    expect(resolveBatchConvertName('img_03.png', 'jpg')).toBe('img_03.jpg');
  });
});
