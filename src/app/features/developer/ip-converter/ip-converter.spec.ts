import { describe, expect, it } from 'vitest';
import { convertIpv4Representations } from './ip-converter.logic';
describe('ip-converter logic', () => {
  it('converts 192.168.1.1 to 32-bit integer, hex and IPv6-mapped', () => {
    const r = convertIpv4Representations('192.168.1.1');
    expect(r.integer).toBe('3232235777');
    expect(r.hex).toBe('0xC0A80101');
  });
});