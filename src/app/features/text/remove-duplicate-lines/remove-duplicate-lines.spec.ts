import { describe, expect, it } from 'vitest';
import { removeDuplicateLines } from './remove-duplicate-lines.logic';
describe('remove-duplicate-lines logic', () => {
  it('keeps first occurrence of each line', () => {
    expect(removeDuplicateLines('a\nb\na\nc\nb')).toBe('a\nb\nc');
  });
});
