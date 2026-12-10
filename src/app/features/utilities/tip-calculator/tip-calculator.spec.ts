import { describe, expect, it } from 'vitest';
import { computeTip } from './tip-calculator.logic';
describe('tip-calculator logic', () => {
  it('computes 20% tip and split', () => {
    expect(computeTip(100, 20, 2)).toEqual({ tip: 20, total: 120, perPerson: 60 });
  });
});