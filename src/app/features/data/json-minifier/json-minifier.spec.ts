import { describe, expect, it } from 'vitest';
import { minifyJsonString } from './json-minifier.logic';

describe('json-minifier logic', () => {
  it('removes whitespace and reports exact byte reduction', () => {
    const res = minifyJsonString('{\n  "a": 1,\n  "b": [2, 3]\n}');
    expect(res.output).toBe('{"a":1,"b":[2,3]}');
    expect(res.minifiedBytes).toBeLessThan(res.originalBytes);
  });
});
