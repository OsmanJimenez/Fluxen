import { describe, expect, it } from 'vitest';
import { toSentenceCase } from './sentence-case.logic';
describe('sentence-case logic', () => {
  it('transforms input accurately', () => {
    expect(toSentenceCase("HELLO WORLD. SECOND LINE!")).toBe("Hello world. Second line!");
  });
});