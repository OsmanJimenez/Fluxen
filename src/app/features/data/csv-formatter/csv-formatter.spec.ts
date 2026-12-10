import { describe, expect, it } from 'vitest';
import { formatCsvString } from './csv-formatter.logic';

describe('csv-formatter logic', () => {
  it('normalizes quoting and trims cells', () => {
    expect(formatCsvString(' a , b \n 1 , 2 ', { quoteAll: true, trimCells: true, newline: '\n' })).toBe('"a","b"\n"1","2"');
  });
});
