import { describe, expect, it } from 'vitest';
import { toKebabCase } from './kebab-case.logic';
describe('kebab-case logic', () => {
  it('transforms input accurately', () => {
    expect(toKebabCase("Hello World Example")).toBe("hello-world-example");
  });
});