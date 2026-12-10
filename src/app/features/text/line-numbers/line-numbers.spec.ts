import { describe, expect, it } from 'vitest';
import { toggleLineNumbers } from './line-numbers.logic';
describe('line-numbers logic', () => {
  it('adds and strips line numbers cleanly', () => {
    const numbered = toggleLineNumbers('a\nb', 'add', 1);
    expect(numbered).toBe('1. a\n2. b');
    expect(toggleLineNumbers(numbered, 'remove')).toBe('a\nb');
  });
});
