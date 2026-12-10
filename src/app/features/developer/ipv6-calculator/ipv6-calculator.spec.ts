import { describe, expect, it } from 'vitest';
import { analyzeIpv6 } from './ipv6-calculator.logic';
describe('ipv6-calculator logic', () => {
  it('expands and compresses IPv6 per RFC 5952', () => {
    const r = analyzeIpv6('2001:db8::1');
    expect(r.expanded).toBe('2001:0db8:0000:0000:0000:0000:0000:0001');
    expect(r.compressed).toBe('2001:db8::1');
  });
});