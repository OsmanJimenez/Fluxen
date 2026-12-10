import { describe, expect, it } from 'vitest';
import { convertCsvDelimiter } from './csv-delimiter-converter.logic';

describe('csv-delimiter-converter logic', () => {
  it('converts comma-separated CSV into semicolon and pipe delimiters', () => {
    expect(convertCsvDelimiter('a,b\n1,2', ';')).toBe('a;b\n1;2');
    expect(convertCsvDelimiter('a,b\n1,2', '|')).toBe('a|b\n1|2');
  });
});
