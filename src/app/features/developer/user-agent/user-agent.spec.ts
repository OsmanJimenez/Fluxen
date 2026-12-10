import { describe, expect, it } from 'vitest';
import { parseUserAgent } from './user-agent.logic';
describe('user-agent logic', () => {
  it('identifies browser, OS and device type', () => {
    const r = parseUserAgent('Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 Chrome/130.0.0.0');
    expect(r.os).toBe('Windows'); expect(r.browser).toContain('Chrome/130');
  });
});