import { describe, expect, it } from 'vitest';
import { removeEmptyLines } from './remove-empty-lines.logic';
describe('remove-empty-lines logic', () => {
  it('removes blank and whitespace-only lines', () => {
    expect(removeEmptyLines('a\n\n  \nb')).toBe('a\nb');
  });
});
