import { describe, expect, it } from 'vitest';
import { normalizeBatchQuality } from './batch-compress.logic';

describe('batch-compress.logic', () => {
  it('normalizes batch compression quality percentage within [0.15, 1]', () => {
    expect(normalizeBatchQuality(76)).toBe(0.76);
    expect(normalizeBatchQuality(5)).toBe(0.15);
    expect(normalizeBatchQuality(140)).toBe(1);
  });
});
