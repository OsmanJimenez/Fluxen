import { describe, expect, it } from 'vitest';
import { toDotCase } from './dot-case.logic';
describe('dot-case logic', () => {
  it('transforms input accurately', () => {
    expect(toDotCase("helloWorld test")).toBe("hello.world.test");
  });
});