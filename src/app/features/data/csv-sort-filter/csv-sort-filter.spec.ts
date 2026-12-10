import { describe, expect, it } from 'vitest';
import { sortAndFilterCsv } from './csv-sort-filter.logic';

describe('csv-sort-filter logic', () => {
  it('sorts numerically and filters matching rows', () => {
    const res = sortAndFilterCsv('name,score\nA,5\nB,100\nC,20', 1, 'desc', '');
    expect(res.output).toBe('name,score\nB,100\nC,20\nA,5');
    const filtered = sortAndFilterCsv('name,score\nA,5\nB,100\nC,20', 1, 'asc', 'b');
    expect(filtered.matchedRows).toBe(1);
  });
});
