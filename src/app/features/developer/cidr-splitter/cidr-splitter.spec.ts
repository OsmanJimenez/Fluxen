import { describe, expect, it } from 'vitest';
import { splitCidrSubnets } from './cidr-splitter.logic';
describe('cidr-splitter logic', () => {
  it('splits /22 into four /24 subnets', () => {
    const r = splitCidrSubnets('10.0.0.0/22', 24);
    expect(r.subnets.map((s) => s.cidr)).toEqual(['10.0.0.0/24', '10.0.1.0/24', '10.0.2.0/24', '10.0.3.0/24']);
  });
});