import { describe, expect, it } from 'vitest';
import { validateJsonWithLocation } from './json-validator.logic';

describe('json-validator logic', () => {
  it('validates well-formed JSON and reports errors on invalid JSON', () => {
    expect(validateJsonWithLocation('{"a":{"b":1}}')).toMatchObject({ valid: true, keyCount: 2 });
    expect(validateJsonWithLocation('{"a": }').valid).toBe(false);
  });
});
