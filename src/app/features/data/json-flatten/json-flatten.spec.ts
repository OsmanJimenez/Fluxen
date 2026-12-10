import { describe, expect, it } from 'vitest';
import { flattenJsonObject } from './json-flatten.logic';

describe('json-flatten logic', () => {
  it('flattens nested objects and arrays into dot-path keys', () => {
    const out = JSON.parse(flattenJsonObject('{"a":{"b":1},"arr":["x","y"]}'));
    expect(out).toEqual({ 'a.b': 1, 'arr.0': 'x', 'arr.1': 'y' });
  });
});
