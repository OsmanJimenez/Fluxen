import { describe, expect, it } from 'vitest';
import { findAndRemoveCsvDuplicates } from './csv-duplicates.logic';

describe('csv-duplicates logic', () => {
  it('counts and removes exact duplicate rows preserving first occurrence', () => {
    const res = findAndRemoveCsvDuplicates('id,name\n1,A\n2,B\n1,A\n1,A');
    expect(res.totalRows).toBe(4);
    expect(res.duplicateCount).toBe(2);
    expect(res.uniqueRows).toBe(2);
  });
});
