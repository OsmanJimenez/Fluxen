import { describe, expect, it } from 'vitest';
import { mergeCsvColumns } from './csv-merge-columns.logic';

describe('csv-merge-columns logic', () => {
  it('merges two selected columns with custom separator into a new appended column', () => {
    const out = mergeCsvColumns('first,last\nAda,Lovelace', 0, 1, ' ', 'full');
    expect(out).toBe('first,last,full\nAda,Lovelace,Ada Lovelace');
  });
});
