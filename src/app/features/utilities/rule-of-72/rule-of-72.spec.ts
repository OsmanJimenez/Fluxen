import { describe, expect, it } from 'vitest';
import { computeRuleOf72 } from './rule-of-72.logic';
describe('rule-of-72 logic', () => {
  it('compares rule of 72 against exact log doubling time', () => {
    const r = computeRuleOf72(8);
    expect(r.approxYears).toBe(9);
    expect(r.exactYears).toBeCloseTo(9.006, 2);
  });
});