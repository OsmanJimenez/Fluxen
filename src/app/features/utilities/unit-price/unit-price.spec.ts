import { describe, expect, it } from 'vitest';
import { compareUnitPrices } from './unit-price.logic';
describe('unit-price logic', () => {
  it('picks cheaper per-unit option', () => {
    const r = compareUnitPrices(5, 500, 8, 1000);
    expect(r.winner).toBe('Opción B');
    expect(r.savingsPct).toBeCloseTo(20, 2);
  });
});