import { describe, expect, it } from 'vitest';
import { convertTsvToCsv } from './tsv-to-csv.logic';

describe('tsv-to-csv logic', () => {
  it('converts TSV to RFC 4180 CSV quoting cells that contain commas', () => {
    expect(convertTsvToCsv('a\tb\n1\tMadrid, ES')).toBe('a,b\n1,"Madrid, ES"');
  });
});
