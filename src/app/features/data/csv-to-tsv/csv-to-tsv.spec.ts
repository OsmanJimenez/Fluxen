import { describe, expect, it } from 'vitest';
import { convertCsvToTsv } from './csv-to-tsv.logic';

describe('csv-to-tsv logic', () => {
  it('converts comma-separated CSV into tab-separated TSV', () => {
    expect(convertCsvToTsv('a,b\n1,"2,3"')).toBe('a\tb\n1\t2,3');
  });
});
