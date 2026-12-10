import { describe, expect, it } from 'vitest';
import { splitCsvColumn } from './csv-split-column.logic';

describe('csv-split-column logic', () => {
  it('splits a column by delimiter into numbered output columns', () => {
    const out = splitCsvColumn('full,role\nAda Lovelace,Dev', 0, ' ');
    expect(out).toBe('full,role,full_1,full_2\nAda Lovelace,Dev,Ada,Lovelace');
  });
});
