import { describe, expect, it } from 'vitest';
import { collapseExtraSpaces } from './remove-extra-spaces.logic';
describe('remove-extra-spaces logic', () => {
  it('collapses multiple spaces/tabs into single space and trims each line', () => {
    expect(collapseExtraSpaces('  a   b\tc  \n  d   e ')).toBe('a b c\nd e');
  });
});
