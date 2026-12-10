import { describe, expect, it } from 'vitest';
import { computeSplitBill } from './split-bill.logic';
describe('split-bill logic', () => {
  it('splits bill + tip evenly', () => {
    const r = computeSplitBill(200, 10, 4);
    expect(r.total).toBe(220);
    expect(r.perPerson).toBe(55);
  });
});