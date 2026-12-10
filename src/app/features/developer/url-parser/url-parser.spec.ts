import { describe, expect, it } from 'vitest';
import { parseUrlParts } from './url-parser.logic';
describe('url-parser logic', () => {
  it('breaks URL into protocol, host, path, query and hash', () => {
    const r = parseUrlParts('https://example.com:8080/a/b?x=1#sec');
    expect(r.hostname).toBe('example.com');
    expect(r.port).toBe('8080');
    expect(r.pathname).toBe('/a/b');
    expect(r.hash).toBe('#sec');
  });
});