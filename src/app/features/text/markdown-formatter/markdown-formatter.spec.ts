import { describe, expect, it } from 'vitest';
import { formatMarkdownConsistent } from './markdown-formatter.logic';
describe('markdown-formatter logic', () => {
  it('normalizes heading spacing, bullet markers, and excessive blank lines', () => {
    expect(formatMarkdownConsistent('#Hi\n* one\n+ two\n\n\nend')).toBe('# Hi\n- one\n- two\n\nend');
  });
});
