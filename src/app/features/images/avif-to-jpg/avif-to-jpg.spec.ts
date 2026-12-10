import { describe, expect, it } from 'vitest';
import { normalizeJpgQuality } from './avif-to-jpg.logic';

describe('avif-to-jpg.logic', () => {
  it('normalizes JPEG quality percentage to [0.1, 1.0]', () => {
    expect(normalizeJpgQuality(90)).toBe(0.9);
    expect(normalizeJpgQuality(0)).toBe(0.1);
    expect(normalizeJpgQuality(150)).toBe(1);
  });
});
