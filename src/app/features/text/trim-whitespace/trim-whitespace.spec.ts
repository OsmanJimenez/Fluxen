import { describe, expect, it } from 'vitest';
import { trimEachLine } from './trim-whitespace.logic';
describe('trim-whitespace logic', () => {
  it('strips leading and trailing whitespace on every line', () => {
    expect(trimEachLine('  a  \n\tb\t')).toBe('a\nb');
  });
});
