import { describe, expect, it } from 'vitest';
import { diffTextByLines } from './text-diff.logic';
describe('text-diff logic', () => {
  it('identifies unchanged, changed, and added lines', () => {
    const res = diffTextByLines('a\nb', 'a\nc\nd');
    expect(res.map((r) => r.kind)).toEqual(['same', 'changed', 'added']);
  });
});
