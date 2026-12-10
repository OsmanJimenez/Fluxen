import { describe, expect, it } from 'vitest';
import { computeVat } from './vat-calculator.logic';
describe('vat-calculator logic', () => {
  it('adds and removes VAT accurately', () => {
    expect(computeVat('add', 100, 19).gross).toBeCloseTo(119, 2);
    expect(computeVat('remove', 119, 19).net).toBeCloseTo(100, 2);
  });
});