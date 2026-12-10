import { describe, expect, it } from 'vitest';
import { diffTextByLines } from './markdown-diff.logic';
describe('markdown-diff logic', () => {
  it('identifies unchanged, changed, and added lines', () => {
    const res = diffTextByLines('a\nb', 'a\nc\nd');
    expect(res.map((r) => r.kind)).toEqual(['same', 'changed', 'added']);
  });
});
