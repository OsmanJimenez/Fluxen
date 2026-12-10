import { describe, expect, it } from 'vitest';
import { toConstantCase } from './constant-case.logic';
describe('constant-case logic', () => {
  it('transforms input accurately', () => {
    expect(toConstantCase("hello world")).toBe("HELLO_WORLD");
  });
});