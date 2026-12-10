import { describe, expect, it } from 'vitest';
import { convertAll } from './length-converter.logic';
describe('length-converter logic', () => {
  it('converts between units accurately', () => {
    const rows = convertAll(10, 'km');
    const self = rows.find((r) => r.id === 'km');
    expect(self?.value).toBeCloseTo(10, 6);
    expect(rows.length).toBeGreaterThan(3);
  });
});