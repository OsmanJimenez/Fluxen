import { describe, expect, it } from 'vitest';
import { compareBinaryBuffers } from './file-compare.logic';
describe('file-compare logic', () => {
  it('detects identical and differing byte offsets', () => {
    expect(compareBinaryBuffers(new Uint8Array([1, 2]), new Uint8Array([1, 2])).identical).toBe(true);
    const d = compareBinaryBuffers(new Uint8Array([1, 2, 3]), new Uint8Array([1, 9, 3]));
    expect(d.identical).toBe(false);
    expect(d.firstDiffOffset).toBe(1);
  });
});