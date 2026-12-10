import { describe, expect, it } from 'vitest';
import { computeRenamedNames } from './batch-rename.logic';
describe('batch-rename logic', () => {
  it('applies numbering, prefix and replacement preserving extension', () => {
    const out = computeRenamedNames(['My Photo.JPG'], { prefix: 'p_{n}_', suffix: '', find: ' ', replace: '-', startIndex: 1, padDigits: 3, lowercase: true });
    expect(out[0].renamed).toBe('p_001_my-photo.jpg');
  });
});