import { describe, expect, it } from 'vitest';
import { computeSubnetInfo } from './subnet-calculator.logic';
describe('subnet-calculator logic', () => {
  it('calculates network, broadcast and usable host count for /24', () => {
    const r = computeSubnetInfo('192.168.10.42/24');
    expect(r.info?.network).toBe('192.168.10.0');
    expect(r.info?.broadcast).toBe('192.168.10.255');
    expect(r.info?.usableHosts).toBe(254);
  });
});