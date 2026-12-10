import { describe, expect, it } from 'vitest';
import { formatSocialLineBreaks } from './line-break-formatter.logic';

describe('line-break-formatter logic', () => {
  it('replaces blank lines with chosen invisible separator and strips trailing spaces', () => {
    const res = formatSocialLineBreaks('Linea 1   \n\nLinea 2\n   \nLinea 3', 'braille');
    expect(res.blankLinesPreserved).toBe(2);
    expect(res.trailingSpacesRemoved).toBe(6);
    expect(res.output).toBe('Linea 1\n\u2800\nLinea 2\n\u2800\nLinea 3');
  });
});
