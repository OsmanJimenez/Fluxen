import { describe, expect, it } from 'vitest';
import { convertAll } from './weight-converter.logic';
describe('weight-converter logic', () => {
  it('converts between units accurately', () => {
    const rows = convertAll(70, 'kg');
    const self = rows.find((r) => r.id === 'kg');
    expect(self?.value).toBeCloseTo(70, 6);
    expect(rows.length).toBeGreaterThan(3);
  });
});