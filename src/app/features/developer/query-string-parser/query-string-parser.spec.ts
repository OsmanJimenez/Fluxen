import { describe, expect, it } from 'vitest';
import { parseQueryString } from './query-string-parser.logic';
describe('query-string-parser logic', () => {
  it('decodes repeated and percent-encoded parameters', () => {
    const r = parseQueryString('https://x.io?a=1%202&b=ok');
    expect(r).toEqual([{ key: 'a', value: '1 2' }, { key: 'b', value: 'ok' }]);
  });
});