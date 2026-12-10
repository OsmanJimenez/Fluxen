import { describe, expect, it } from 'vitest';
import { toTitleCase } from './title-case.logic';
describe('title-case logic', () => {
  it('transforms input accurately', () => {
    expect(toTitleCase("the quick brown fox")).toBe("The Quick Brown Fox");
  });
});