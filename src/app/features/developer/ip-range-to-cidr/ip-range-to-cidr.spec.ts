import { describe, expect, it } from 'vitest';
import { computeRangeCidrs } from './ip-range-to-cidr.logic';
describe('ip-range-to-cidr logic', () => {
  it('computes minimal CIDR cover for an IPv4 range', () => {
    expect(computeRangeCidrs('192.168.0.0', '192.168.1.255').cidrs).toEqual(['192.168.0.0/23']);
  });
});