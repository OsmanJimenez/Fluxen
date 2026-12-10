import { describe, expect, it } from 'vitest';
import { buildQueryString } from './query-string-builder.logic';
describe('query-string-builder logic', () => {
  it('encodes parameters into valid query string', () => {
    expect(buildQueryString('https://a.co', 'q=a b\np=2')).toBe('https://a.co?q=a+b&p=2');
  });
});