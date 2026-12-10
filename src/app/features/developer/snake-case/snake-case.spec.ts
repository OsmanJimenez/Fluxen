import { describe, expect, it } from 'vitest';
import { toSnakeCase } from './snake-case.logic';
describe('snake-case logic', () => {
  it('transforms input accurately', () => {
    expect(toSnakeCase("HelloWorld API")).toBe("hello_world_api");
  });
});