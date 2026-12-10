import { describe, expect, it } from 'vitest';
import { computeLineDiff } from './diff-checker.logic';
describe('diff-checker logic', () => {
  it('computes LCS line diff with add/del/same markers', () => {
    const d = computeLineDiff('a\nb', 'a\nc');
    expect(d.some((x) => x.kind === 'del' && x.text === 'b')).toBe(true);
    expect(d.some((x) => x.kind === 'add' && x.text === 'c')).toBe(true);
  });
});