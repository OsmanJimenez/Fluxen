import { describe, expect, it } from 'vitest';
import { convertCurlCommand } from './curl-converter.logic';
describe('curl-converter logic', () => {
  it('parses cURL and converts to fetch and python', () => {
    const f = convertCurlCommand("curl -X POST https://a.io -H 'X-Key: 1' -d 'hi'", 'fetch');
    expect(f).toContain('fetch("https://a.io"');
    expect(convertCurlCommand("curl https://a.io", 'python')).toContain('requests.request');
  });
});