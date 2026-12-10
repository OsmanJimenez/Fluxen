import { describe, expect, it } from 'vitest';
import { formatXml, minifyXml } from './xml-formatter.logic';
describe('xml-formatter logic', () => {
  it('formats and minifies XML cleanly', () => {
    expect(formatXml('<a><b>1</b></a>')).toContain('  <b>');
    expect(minifyXml('<a>\n  <b>1</b>\n</a>')).toBe('<a><b>1</b></a>');
  });
});