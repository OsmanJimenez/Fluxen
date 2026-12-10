import { describe, expect, it } from 'vitest';
import { toPascalCase } from './pascal-case.logic';
describe('pascal-case logic', () => {
  it('transforms input accurately', () => {
    expect(toPascalCase("hello_world test")).toBe("HelloWorldTest");
  });
});