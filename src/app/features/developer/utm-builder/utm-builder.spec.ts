import { describe, expect, it } from 'vitest';
import { buildUtmUrl } from './utm-builder.logic';
describe('utm-builder logic', () => {
  it('appends UTM query parameters cleanly', () => {
    const out = buildUtmUrl('https://a.co', 'gh', 'referral', 'v2');
    expect(out).toContain('utm_source=gh');
    expect(out).toContain('utm_campaign=v2');
  });
});