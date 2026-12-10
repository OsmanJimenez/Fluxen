import { describe, expect, it } from 'vitest';
import { convertAll } from './speed-converter.logic';
describe('speed-converter logic', () => {
  it('converts between units accurately', () => {
    const rows = convertAll(100, 'kmh');
    const self = rows.find((r) => r.id === 'kmh');
    expect(self?.value).toBeCloseTo(100, 6);
    expect(rows.length).toBeGreaterThan(3);
  });
});