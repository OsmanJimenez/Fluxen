import { describe, expect, it } from 'vitest';
import { unflattenJsonObject } from './json-unflatten.logic';

describe('json-unflatten logic', () => {
  it('reconstructs nested objects and arrays from dot-path keys', () => {
    const out = JSON.parse(unflattenJsonObject('{"a.b":1,"arr.0":"x","arr.1":"y"}'));
    expect(out).toEqual({ a: { b: 1 }, arr: ['x', 'y'] });
  });
});
