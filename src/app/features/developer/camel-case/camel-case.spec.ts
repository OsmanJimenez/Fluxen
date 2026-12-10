import { describe, expect, it } from 'vitest';
import { toCamelCase } from './camel-case.logic';
describe('camel-case logic', () => {
  it('transforms input accurately', () => {
    expect(toCamelCase("hello world_example")).toBe("helloWorldExample");
  });
});