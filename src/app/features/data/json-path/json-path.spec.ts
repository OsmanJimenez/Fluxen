import { describe, expect, it } from 'vitest';
import { evaluateJsonPath } from './json-path.logic';

describe('json-path logic', () => {
  it('evaluates dot paths, array wildcards, indices, and recursive descent', () => {
    const json = '{"store":{"book":[{"title":"A","price":10},{"title":"B","price":20}]}}';
    expect(evaluateJsonPath(json, '$.store.book[*].title')).toEqual(['A', 'B']);
    expect(evaluateJsonPath(json, '$.store.book[1].price')).toEqual([20]);
    expect(evaluateJsonPath(json, '$..price')).toEqual([10, 20]);
  });
});
