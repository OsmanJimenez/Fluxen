import { describe, expect, it } from 'vitest';
import { convertCategory } from './unit-converter.logic';
describe('unit-converter logic', () => {
  it('converts across multiple categories', () => {
    expect(convertCategory('length', 1, 'km', 'm')).toBe(1000);
    expect(convertCategory('bytes', 1, 'KiB', 'B')).toBe(1024);
  });
});