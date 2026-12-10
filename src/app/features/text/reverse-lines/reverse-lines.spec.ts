import { describe, expect, it } from 'vitest';
import { reverseTextLines } from './reverse-lines.logic';
describe('reverse-lines logic', () => {
  it('flips exact line order bottom-to-top', () => {
    expect(reverseTextLines('1\n2\n3')).toBe('3\n2\n1');
  });
});
