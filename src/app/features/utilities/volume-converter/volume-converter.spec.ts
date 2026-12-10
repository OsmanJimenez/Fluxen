import { describe, expect, it } from 'vitest';
import { convertAll } from './volume-converter.logic';
describe('volume-converter logic', () => {
  it('converts between units accurately', () => {
    const rows = convertAll(10, 'l');
    const self = rows.find((r) => r.id === 'l');
    expect(self?.value).toBeCloseTo(10, 6);
    expect(rows.length).toBeGreaterThan(3);
  });
});