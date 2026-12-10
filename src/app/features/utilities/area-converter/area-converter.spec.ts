import { describe, expect, it } from 'vitest';
import { convertAll } from './area-converter.logic';
describe('area-converter logic', () => {
  it('converts between units accurately', () => {
    const rows = convertAll(100, 'm2');
    const self = rows.find((r) => r.id === 'm2');
    expect(self?.value).toBeCloseTo(100, 6);
    expect(rows.length).toBeGreaterThan(3);
  });
});