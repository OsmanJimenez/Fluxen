import { describe, expect, it } from 'vitest';
import { convertAll } from './bytes-converter.logic';
describe('bytes-converter logic', () => {
  it('converts between units accurately', () => {
    const rows = convertAll(1, 'GB');
    const self = rows.find((r) => r.id === 'GB');
    expect(self?.value).toBeCloseTo(1, 6);
    expect(rows.length).toBeGreaterThan(3);
  });
});